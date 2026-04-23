---
title: A modern C++17 utility that collect PC sensors data and upload as a file via HTTP POST 
description: Runs a shell command to collect sensor or system output
authorName: "Artem Melnyk"
authorImage: "/avatars/Artem-Melnyk.jpeg"
coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
date: "2025-06-25"
tags: ["C++", "IoT", "Edge Computing"]
---

# 🚀 Introducing Sensor Data Uploader: Effortless Sensor Telemetry from Edge Devices

We’re excited to announce the first public release of **Sensor Data Uploader**, a lightweight and efficient open-source tool designed to **collect, process, and transmit sensor data** from edge devices to your backend or cloud platform — reliably and securely.

---

## 🔧 What Is It?

**Sensor Data Uploader** is a C++-based command-line application designed to run on embedded Linux systems, Raspberry Pi, and industrial gateways. It reads local sensor data, formats it, and sends it over HTTP using `libcurl`. It also integrates seamlessly with **systemd**, allowing it to be managed like a proper Linux service.

---

## 💡 Why Did We Build It?

Managing sensor fleets in industrial or research environments often means:

- Dealing with fragmented data sources  
- Writing repetitive upload scripts  
- Fighting flaky Wi-Fi or limited compute

We needed something:

- **Simple** enough to configure  
- **Reliable** on low-power hardware  
- **Easy to deploy** via `.deb` packages  

So we built one!

---

## ✅ Key Features

- 📦 Lightweight binary with no runtime dependencies  
- 🌐 Configurable HTTP POST endpoint  
- 🔐 Secure and retry-capable upload logic  
- 🔁 Systemd service ready for automation  
- 🧪 Fully open-source & CI-packaged for Debian systems  

---

## 📥 How to Install

You can install it in seconds from our APT repository:

```bash
echo "deb [trusted=yes] https://melnyk.ovh/apt/binary-amd64/ ./" | sudo tee /etc/apt/sources.list.d/melnyk.list
sudo apt update
sudo apt install sensor-data-uploader
```

Then start and check logs:

```bash
sudo systemctl enable --now send-sensor-probe.service
journalctl -u send-sensor-probe.service -f
```

---

## 📡 Ready for the Field

The tool is now running in field trials and internal deployments. It’s designed to scale — plug it into your own MQTT broker, database, or cloud function.

---

## 🤝 Contributions Welcome

This is just the beginning. We're planning:

- JSON config parsing  
- MQTT and WebSocket backends  
- Optional local buffering  

If you're building an IoT project or managing edge sensors — we’d love your feedback or contributions!

---

## 🔗 Links

- **GitLab Repo:** [🔗 [link-to-repo](https://gitlab.com/didactic/cpp/send-sensor-probe#)]
- **Debian APT Repo:** [https://melnyk.ovh/apt/](https://melnyk.ovh/apt/)
- **License:** BSD License