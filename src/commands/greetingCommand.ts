#!/usr/bin/env node

const printGreeting = () => {
    console.log(`
    ██╗    ██╗███████╗██╗     ██████╗  ██████╗ ██╗   ██╗██╗
    ██║    ██║██╔════╝██║     ╚════██╗██╔════╝ ██║   ██║██║
    ██║ █╗ ██║█████╗  ██║      █████╔╝██║█████╗██║   ██║██║
    ██║███╗██║██╔══╝  ██║     ██╔═══╝ ██║╚════╝██║   ██║██║
    ╚███╔███╔╝███████╗███████╗███████╗╚██████╗ ╚██████╔╝██║
     ╚══╝╚══╝ ╚══════╝╚══════╝╚══════╝ ╚═════╝  ╚═════╝ ╚═╝
    
    Welcome to Copan UI script refer to the following to get started

    copan-ui init [Initialise the cui.json to manage your components]
    copan-ui install --component_name-- [to install the component you desire]
    
    Feel free to refer to copanui.pages.dev to get more info on the UI library and how to use it
    `)
};

export { printGreeting };
