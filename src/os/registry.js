import { User, FolderSimple, Trophy, NotePencil, GearSix, EnvelopeSimple, TerminalWindow, FilePdf, ChalkboardTeacher, GameController, Path } from '@phosphor-icons/react';
import AboutApp from '../apps/AboutApp';
import ProjectsApp from '../apps/ProjectsApp';
import TrophiesApp from '../apps/TrophiesApp';
import ExperienceApp from '../apps/ExperienceApp';
import SkillsApp from '../apps/SkillsApp';
import WorkshopsApp from '../apps/WorkshopsApp';
import FlappyApp from '../apps/FlappyApp';
import SnakeApp from '../apps/SnakeApp';
import MailApp from '../apps/MailApp';
import TerminalApp from '../apps/TerminalApp';
import { profile } from '../data';

// Every app on the system. `href` apps open a link instead of a window.
export const apps = [
    { id: 'about', label: 'About', title: 'About Prajjwal', icon: User, color: '#1d4ed8', component: AboutApp, size: { w: 660, h: 560 } },
    { id: 'workshops', label: 'Hire & Classes', title: 'Workshops, Orientations & Classes', icon: ChalkboardTeacher, color: '#0f766e', component: WorkshopsApp, size: { w: 780, h: 520 } },
    { id: 'projects', label: 'Projects', title: 'Projects', icon: FolderSimple, color: '#2563eb', component: ProjectsApp, size: { w: 880, h: 540 } },
    { id: 'trophies', label: 'Honours', title: 'Honours', icon: Trophy, color: '#b45309', component: TrophiesApp, size: { w: 640, h: 580 } },
    { id: 'experience', label: 'Experience', title: 'Experience', icon: NotePencil, color: '#c2410c', component: ExperienceApp, size: { w: 720, h: 460 } },
    { id: 'skills', label: 'Skills', title: 'Skills', icon: GearSix, color: '#475569', component: SkillsApp, size: { w: 700, h: 480 } },
    { id: 'game', label: 'Flappy Packet', title: 'Flappy Packet', icon: GameController, color: '#4338ca', component: FlappyApp, size: { w: 540, h: 460 } },
    { id: 'snake', label: 'Byte Snake', title: 'Byte Snake', icon: Path, color: '#15803d', component: SnakeApp, size: { w: 460, h: 500 } },
    { id: 'mail', label: 'Contact', title: 'Contact & Booking', icon: EnvelopeSimple, color: '#0369a1', component: MailApp, size: { w: 640, h: 540 } },
    { id: 'terminal', label: 'Terminal', title: 'Terminal (zsh)', icon: TerminalWindow, color: '#1f2937', component: TerminalApp, size: { w: 660, h: 420 } },
    // Resume only appears once profile.resume points at a file
    ...(profile.resume ? [
    { id: 'resume', label: 'Resume', title: 'Resume', icon: FilePdf, color: '#dc2626', href: profile.resume },
    ] : []),
];

export const getApp = (id) => apps.find((a) => a.id === id);
