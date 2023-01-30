---
title: How to run user program when the Raspberry Pi boots according to ChatGPT
description: How to run user program when the Raspberry Pi boots according to ChatGPT
author: Artem Melnyk
authorImage: https://melnyk.fr/img/melnyk.jpg
coverImage: "https://melnyk.fr/media/blog01/DALL%C2%B7E%202023-01-30%2016.40.52%20-%20A%20hand-drawn%20sketch%20on%20the%20white%20background%20of%20an%20embedded%20personal%20computer%20as%20an%20electronic%20card%20with%20red%20raspberries%20around%20it.%20.png"
date: "2023-01-30"
---
# How to run user program when the Raspberry Pi boots.

To run a user program on Raspberry Pi at boot, you can follow these steps:

    Create a script for your program in the "/etc/init.d/" directory.
    Make the script executable by running sudo chmod +x /etc/init.d/yourscript.
    Update the system boot sequence by running sudo update-rc.d yourscript defaults.
    Reboot the Raspberry Pi to confirm the script runs at boot.

Alternatively, you can also add the command to run your program to the "/etc/rc.local" file, above the "exit 0" line. This file is executed at boot before the graphical user interface starts.