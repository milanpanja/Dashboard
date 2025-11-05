import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, interval, Subscription } from 'rxjs';

interface Session {
  id: string;
  start: string; // ISO
  end?: string;
  durationMs?: number;
}

const STORAGE_KEY = 'timeTracker_sessions_v1';

@Injectable({ providedIn: 'root' })
export class TimeTrackerService {
  private sessions: Session[] = [];
  private activeSession: Session | null = null;

  private tickSub: Subscription | null = null;
  public totalTime$ = new BehaviorSubject<number>(0); // total ms (includes active session)

  constructor(private ngZone: NgZone) {
    this.loadFromStorage();
    this.recalculateAll();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.pauseActiveSession();
      else this.resumeActiveSession();
    });

    window.addEventListener('beforeunload', () => {
      this.endActiveSession();
      this.saveToStorage();
    });

    // if there is an unfinished session from storage, resume ticker
    if (this.activeSession) {
      this.startTicker();
    }
  }

  startNewSession() {
    if (this.activeSession) return;
    const id = Math.random().toString(36).slice(2, 9);
    const start = new Date().toISOString();
    this.activeSession = { id, start };
    this.sessions.push(this.activeSession);
    this.startTicker();
    this.recalculateAll();
    this.saveToStorage();
  }

  endActiveSession() {
    if (!this.activeSession) return;
    const end = new Date();
    this.activeSession.end = end.toISOString();
    this.activeSession.durationMs = end.getTime() - new Date(this.activeSession.start).getTime();
    this.activeSession = null;
    this.stopTicker();
    this.recalculateAll();
    this.saveToStorage();
  }

  private pauseActiveSession() {
    this.stopTicker();
  }

  private resumeActiveSession() {
    if (!this.activeSession) return;
    this.startTicker();
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.sessions));
    } catch (e) {
      console.error('TimeTracker save failed', e);
    }
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      this.sessions = JSON.parse(raw) || [];
      const maybeActive = this.sessions.find(s => !s.end);
      if (maybeActive) this.activeSession = maybeActive;
    } catch (e) {
      console.error('TimeTracker load failed', e);
      this.sessions = [];
    }
  }

  private startTicker() {
    if (this.tickSub) return;
    this.ngZone.runOutsideAngular(() => {
      this.tickSub = interval(1000).subscribe(() => {
        this.ngZone.run(() => {
          this.recalculateAll();
        });
      });
    });
    this.recalculateAll();
  }

  private stopTicker() {
    if (this.tickSub) {
      this.tickSub.unsubscribe();
      this.tickSub = null;
    }
  }

  private recalculateAll() {
    // sum stored durations
    const totalStored = this.sessions.reduce((acc, s) => acc + (s.durationMs ?? 0), 0);
    // if active, compute extra current duration
    const extra = this.activeSession ? (Date.now() - new Date(this.activeSession.start).getTime()) : 0;
    const total = totalStored + extra;
    this.totalTime$.next(total);
  }

  // Optional: expose total as synchronous getter if needed
  getTotalMsSnapshot(): number {
    return this.totalTime$.value;
  }

  // Clear (dev)
  clearAll() {
    this.sessions = [];
    this.activeSession = null;
    this.stopTicker();
    this.saveToStorage();
    this.recalculateAll();
  }
}
