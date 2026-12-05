import { User, FolderSimple, Trophy, NotePencil, GearSix, EnvelopeSimple, TerminalWindow, FilePdf } from '@phosphor-icons/react';
import AboutApp from '../apps/AboutApp';
import ProjectsApp from '../apps/ProjectsApp';
import TrophiesApp from '../apps/TrophiesApp';
import ExperienceApp from '../apps/ExperienceApp';
import SkillsApp from '../apps/SkillsApp';
import MailApp from '../apps/MailApp';
import TerminalApp from '../apps/TerminalApp';
import { profile } from '../data';

// Every app on the system. `href` apps open a link instead of a window.
export const apps = [
    { id: 'about', label: 'About', title: 'About Prajjwal', icon: User, color: '#4d8cf5', component: AboutApp, size: { w: 640, h: 540 } },
    { id: 'projects', label: 'Projects', title: 'Projects', icon: FolderSimple, color: '#38bdf8', component: ProjectsApp, size: { w: 880, h: 540 } },
    { id: 'trophies', label: 'Honours', title: 'Honours', icon: Trophy, color: '#fbbf24', component: TrophiesApp, size: { w: 640, h: 580 } },
    { id: 'experience', label: 'Experience', title: 'Experience', icon: NotePencil, color: '#fb923c', component: ExperienceApp, size: { w: 720, h: 460 } },
    { id: 'skills', label: 'Skills', title: 'Skills', icon: GearSix, color: '#a78bfa', component: SkillsApp, size: { w: 700, h: 480 } },
    { id: 'mail', label: 'Contact', title: 'Contact', icon: EnvelopeSimple, color: '#2dd4bf', component: MailApp, size: { w: 620, h: 520 } },
    { id: 'terminal', label: 'Terminal', title: 'Terminal', icon: TerminalWindow, color: '#4ade80', component: TerminalApp, size: { w: 660, h: 420 } },
    // Resume only appears once profile.resume points at a file
    ...(profile.resume ? [
    { id: 'resume', label: 'Resume', title: 'Resume', icon: FilePdf, color: '#ff5370', href: profile.resume },
    ] : []),
];

export const getApp = (id) => apps.find((a) => a.id === id);
