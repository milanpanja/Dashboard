import { RouterModule, Routes } from '@angular/router';
import { Mydashboard } from './mydashboard/mydashboard';
import { GettingStarted } from './getting-started/getting-started';
import { Apis } from './apis/apis';
import { Activity } from './activity/activity';
import { Organizations } from './organizations/organizations';
import { ProfileDropdown } from './profile-dropdown/profile-dropdown';

import { Login } from './login/login';
import { Signup } from './signup/signup';
import { NgModule } from '@angular/core';
import { App } from './app';
import { BrowserModule } from '@angular/platform-browser';




export const routes: Routes = [

    {
        path: 'profile-dropdown',
        component: ProfileDropdown,
       
    },
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        component: Mydashboard
    },
    {
        path: 'getting-started',
        component: GettingStarted
    },
    {
        path: 'activity',
        component: Activity
    },
    {
        path: 'apis',
        component: Apis
    },
    {
        path: 'organizations',
        component: Organizations
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'signup',
        component: Signup
    },



];




