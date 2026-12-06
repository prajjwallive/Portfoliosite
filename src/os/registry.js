import { User, FolderSimple, Trophy, NotePencil, GearSix, EnvelopeSimple, TerminalWindow, FilePdf, ChalkboardTeacher, GameController } from '@phosphor-icons/react';
import AboutApp from '../apps/AboutApp';
import ProjectsApp from '../apps/ProjectsApp';
import TrophiesApp from '../apps/TrophiesApp';
import ExperienceApp from '../apps/ExperienceApp';
import SkillsApp from '../apps/SkillsApp';
import WorkshopsApp from '../apps/WorkshopsApp';
import FlappyApp from '../apps/FlappyApp';
import MailApp from '../apps/MailApp';
import TerminalApp from '../apps/TerminalApp';
import { profile } from '../data';

// Every app on the system. `href` apps open a link instead of a window.
export const apps = [
    { id: 'about', label: 'About', title: 'About Prajjwal', icon: User, color: '#367bf0', component: AboutApp, size: { w: 660, h: 560 } },
    { id: 'workshops', label: 'Hire & Classes', title: 'Workshops, Orientations & Classes', icon: ChalkboardTeacher, color: '#0ea5e9', component: WorkshopsApp, size: { w: 780, h: 520 } },
    { id: 'projects', label: 'Projects', title: 'Projects', icon: FolderSimple, color: '#38bdf8', component: ProjectsApp, size: { w: 880, h: 540 } },
    { id: 'trophies', label: 'Honours', title: 'Honours', icon: Trophy, color: '#f59e0b', component: TrophiesApp, size: { w: 640, h: 580 } },
    { id: 'experience', label: 'Experience', title: 'Experience', icon: NotePencil, color: '#fb923c', component: ExperienceApp, size: { w: 720, h: 460 } },
    { id: 'skills', label: 'Skills', title: 'Skills', icon: GearSix, color: '#8b5cf6', component: SkillsApp, size: { w: 700, h: 480 } },
    { id: 'game', label: 'Flappy Packet', title: 'Flappy Packet', icon: GameController, color: '#2563eb', component: FlappyApp, size: { w: 540, h: 460 } },
    { id: 'mail', label: 'Contact', title: 'Contact & Booking', icon: EnvelopeSimple, color: '#14b8a6', component: MailApp, size: { w: 640, h: 540 } },
    { id: 'terminal', label: 'Terminal', title: 'Terminal (zsh)', icon: TerminalWindow, color: '#22c55e', component: TerminalApp, size: { w: 660, h: 420 } },
    // Resume only appears once profile.resume points at a file
    ...(profile.resume ? [
    { id: 'resume', label: 'Resume', title: 'Resume', icon: FilePdf, color: '#ff5370', href: profile.resume },
    ] : []),
];

export const getApp = (id) => apps.find((a) => a.id === id);
