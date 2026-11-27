import {updates} from './updates';
import { ApplicationHome } from '@aether/session/home';
import type { AppHomeDefinition } from '@aether/session/home/types';
import { createDocument } from '../create-document';

export const homeDefinition: AppHomeDefinition = {updates,
    brand: "Aether Animation",
    appIcon: "animation",
    appUrl: "./index.html",
    accept: ".anima,.aether",
    uploadPattern: /\.(anima|aether)$/i,
    uploadHint: "Import an .anima character or .aether workspace file.",
    heroLead: "Create a character, pick up recent work, or bring an existing rig into your library.",
    emptyHint: "Create a Character or import a rig to get started.",
    fallbackIcon: "file-character",
    types: [
      { id: "character", label: "Characters", icon: "file-character", test: /\.anima$/ },
      { id: "workspace", label: "Workspaces", icon: "file-workspace", test: /\.aether$/ },
      { id: "show", label: "Shows", icon: "file-show", test: /\.show$/ },
    ],
    menu: [["folder","Folder","file-folder"],["character","Character","file-character"],["import","Import file…","import"]],
    start: [
      { kind: "character", title: "Character", tagline: "Rig and pose a machine", icon: "file-character", action: "new-doc" },
      { kind: "clip", title: "Clip", tagline: "Author motion inside a character", icon: "file-clip", tooltip: "Clips are authored inside an open character." },
      { kind: "show", title: "Show", tagline: "Sequence clips for playback", icon: "file-show", tooltip: "Show authoring arrives with the web session bridge." },
      { kind: "project", title: "Project", tagline: "Group related documents", icon: "file-project", tooltip: "Projects are a CAD library feature today." },
    ],
  create:async(_kind,name,{storage,destination})=>storage.createFile(await createDocument(name),destination),
};
export function Home(){return <ApplicationHome definition={homeDefinition}/>;}
