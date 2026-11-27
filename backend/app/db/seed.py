"""Seed initial portfolio data: admin user, skills, projects, blog posts."""

from __future__ import annotations

from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_password
from app.models import BlogPost, Project, ProjectTag, Skill, User


def _ensure_admin(db: Session) -> None:
    settings = get_settings()
    existing = db.query(User).filter(User.email == settings.admin_email).first()
    if existing:
        return
    db.add(
        User(
            email=settings.admin_email,
            password_hash=hash_password(settings.admin_initial_password),
            is_active=True,
            is_admin=True,
        )
    )


def _ensure_skills(db: Session) -> None:
    if db.query(Skill).count() > 0:
        return
    # November 2026 CV and public-repository snapshot; proficiency is unrated.
    seeded = [('OpenCV', 'Image Processing & CV', 0, 0),
     ('MediaPipe', 'Image Processing & CV', 0, 1),
     ('Image preprocessing', 'Image Processing & CV', 0, 2),
     ('CNN classification', 'Image Processing & CV', 0, 3),
     ('YOLOv8 leaf detection', 'Image Processing & CV', 0, 4),
     ('PyTorch', 'AI/ML & Data Science', 0, 5),
     ('scikit-learn', 'AI/ML & Data Science', 0, 6),
     ('Vision Transformers', 'AI/ML & Data Science', 0, 7),
     ('Self-supervised learning', 'AI/ML & Data Science', 0, 8),
     ('Transfer learning', 'AI/ML & Data Science', 0, 9),
     ('Ensemble models', 'AI/ML & Data Science', 0, 10),
     ('SHAP explainability', 'AI/ML & Data Science', 0, 11),
     ('Spiking neural networks', 'AI/ML & Data Science', 0, 12),
     ('Battery health estimation', 'AI/ML & Data Science', 0, 13),
     ('Gemini Vision API', 'NLP & LLM', 0, 14),
     ('Document transcription', 'NLP & LLM', 0, 15),
     ('AI-assisted text correction', 'NLP & LLM', 0, 16),
     ('n8n', 'NLP & LLM', 0, 17),
     ('Python', 'Languages', 0, 18),
     ('C', 'Languages', 0, 19),
     ('C++', 'Languages', 0, 20),
     ('TypeScript', 'Languages', 0, 21),
     ('JavaScript', 'Languages', 0, 22),
     ('PHP', 'Languages', 0, 23),
     ('C#', 'Languages', 0, 24),
     ('SQL', 'Languages', 0, 25),
     ('ESP32 / ESP32-S3', 'Robotics & Hardware', 0, 26),
     ('ESP8266', 'Robotics & Hardware', 0, 27),
     ('Arduino', 'Robotics & Hardware', 0, 28),
     ('Raspberry Pi 5', 'Robotics & Hardware', 0, 29),
     ('GPIO & PWM', 'Robotics & Hardware', 0, 30),
     ('SPI / TFT displays', 'Robotics & Hardware', 0, 31),
     ('INA219 / DHT11', 'Robotics & Hardware', 0, 32),
     ('NVS / EEPROM', 'Robotics & Hardware', 0, 33),
     ('Wi-Fi & BLE provisioning', 'Robotics & Hardware', 0, 34),
     ('OTA updates', 'Robotics & Hardware', 0, 35),
     ('MQTT over TLS', 'Robotics & Hardware', 0, 36),
     ('HiveMQ Cloud', 'Robotics & Hardware', 0, 37),
     ('Home Assistant', 'Robotics & Hardware', 0, 38),
     ('Wake-on-LAN', 'Robotics & Hardware', 0, 39),
     ('FastAPI', 'Backend & Data', 0, 40),
     ('REST APIs', 'Backend & Data', 0, 41),
     ('.NET', 'Backend & Data', 0, 42),
     ('SQLAlchemy', 'Backend & Data', 0, 43),
     ('MySQL', 'Backend & Data', 0, 44),
     ('MongoDB', 'Backend & Data', 0, 45),
     ('Supabase', 'Backend & Data', 0, 46),
     ('Oracle', 'Backend & Data', 0, 47),
     ('SQL Server', 'Backend & Data', 0, 48),
     ('React', 'Frontend', 0, 49),
     ('Next.js', 'Frontend', 0, 50),
     ('HTML / CSS', 'Frontend', 0, 51),
     ('Tailwind CSS', 'Frontend', 0, 52),
     ('Flutter', 'Frontend', 0, 53),
     ('Streamlit', 'Frontend', 0, 54),
     ('Windows Forms', 'Frontend', 0, 55),
     ('Git', 'Development Tools', 0, 56),
     ('Docker', 'Development Tools', 0, 57),
     ('Linux', 'Development Tools', 0, 58),
     ('Vercel', 'Development Tools', 0, 59),
     ('Cloudflare Tunnel', 'Development Tools', 0, 60),
     ('Jupyter Notebook', 'Development Tools', 0, 61),
     ('Google Colab', 'Development Tools', 0, 62),
     ('Kaggle', 'Development Tools', 0, 63),
     ('PC troubleshooting', 'IT Support & Design', 0, 64),
     ('Windows administration', 'IT Support & Design', 0, 65),
     ('TCP/IP fundamentals', 'IT Support & Design', 0, 66),
     ('Microsoft Office', 'IT Support & Design', 0, 67),
     ('Adobe Photoshop', 'IT Support & Design', 0, 68),
     ('Adobe Illustrator', 'IT Support & Design', 0, 69),
     ('Adobe Audition', 'IT Support & Design', 0, 70),
     ('Technical event setup', 'IT Support & Design', 0, 71)]
    for name, category, prof, order in seeded:
        db.add(Skill(name=name, category=category, proficiency=prof, sort_order=order))


def _ensure_projects(db: Session) -> None:
    if db.query(Project).count() > 0:
        return

    # Public GitHub snapshot verified 2026-11-28; forks and empty repositories excluded.
    projects = [{'slug': 'potato-disease-classification-cnn',
      'title': 'Potato Disease Classification — Custom CNN',
      'summary': 'A computer vision coursework project exploring custom CNNs for potato-leaf disease '
                 'classification.',
      'description': '## Overview\n'
                     'A computer vision coursework project exploring custom CNNs for potato-leaf '
                     'disease classification.\n'
                     '\n'
                     '## What it includes\n'
                     '- A training and evaluation notebook for a custom convolutional model.\n'
                     '- Separate regularized and unregularized model checkpoints in the public '
                     'repository.\n'
                     '- An image-classification experiment supporting my broader crop-disease '
                     'research.\n'
                     '\n'
                     '## Scope\n'
                     'This is a coursework model experiment. The upload demo on this portfolio uses a '
                     'separately labelled placeholder scorer, not these trained checkpoints.',
      'category': 'Image Processing & Computer Vision',
      'tech_stack': 'Python, PyTorch, Jupyter Notebook',
      'github_url': 'https://github.com/nafizurnayem/Potato-Disease-Classification-using-Custom-CNN',
      'live_url': None,
      'image_url': '/projects/potato-disease-chart.webp',
      'image_credit': 'Reference chart — Agricultural Research Center, 2022',
      'status': 'published',
      'featured': True,
      'tags': ['cnn', 'computer-vision', 'deep-learning', 'agriculture', 'cvpr']},
     {'slug': 'images-to-pdf-converter',
      'title': 'Images to PDF Converter',
      'summary': 'A lightweight Python utility that combines a directory of images into one PDF '
                 'without re-encoding the image data.',
      'description': '## Overview\n'
                     'A lightweight Python utility that combines a directory of images into one PDF '
                     'without re-encoding the image data.\n'
                     '\n'
                     '## What it includes\n'
                     '- Batch conversion of images from a local directory.\n'
                     '- Support for PNG, JPEG, GIF, and BMP inputs.\n'
                     '- Lossless image embedding through img2pdf, with configurable input and output '
                     'paths.',
      'category': 'Tools & Utilities',
      'tech_stack': 'Python, img2pdf',
      'github_url': 'https://github.com/nafizurnayem/images-to-pdf-converter',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['python', 'pdf', 'batch-processing', 'tools']},
     {'slug': 'smart-lamp-document-scanner',
      'title': 'Smart Lamp — AI Document Digitization',
      'summary': 'A Raspberry Pi document-capture system combining image preprocessing, '
                 'Gemini-assisted reading and correction, and PDF or Word export.',
      'description': '## Overview\n'
                     'A Raspberry Pi document-capture system combining image preprocessing, '
                     'Gemini-assisted reading and correction, and PDF or Word export.\n'
                     '\n'
                     '## What it includes\n'
                     '- Camera capture and document image preprocessing.\n'
                     '- Gemini integration for transcription, text correction, and mathematical '
                     'content suggestions.\n'
                     '- PDF and Word export, local file storage, and a web dashboard for access and '
                     'sharing.\n'
                     '- Wi-Fi setup and optional MediaPipe hand-landmark input.\n'
                     '\n'
                     '## Scope\n'
                     'Real AI processing requires a configured Gemini API key. Without it, the '
                     'repository provides a placeholder export flow for testing. The related human-AI '
                     'interface research is ongoing.',
      'category': 'Image Processing & Computer Vision',
      'tech_stack': 'Python, OpenCV, MediaPipe, Gemini Vision API, Raspberry Pi, PDF/DOCX',
      'github_url': 'https://github.com/nafizurnayem/Smart_Lamp_System',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': True,
      'tags': ['opencv', 'image-processing', 'llm', 'raspberry-pi', 'ocr', 'gemini']},
     {'slug': 'model-testing-lab',
      'title': 'YOLOv8 Leaf Detection Experiments',
      'summary': 'A Jupyter notebook exploring YOLOv8-based leaf detection with a dual-GPU experiment '
                 'setup.',
      'description': '## Overview\n'
                     'A Jupyter notebook exploring YOLOv8-based leaf detection with a dual-GPU '
                     'experiment setup.\n'
                     '\n'
                     '## What it includes\n'
                     '- A leaf-detection notebook in the Testing_Models repository.\n'
                     '- Experiment preparation for training and evaluating a detector with multiple '
                     'GPUs.\n'
                     '- A focused model experiment connected to leaf-region detection research.\n'
                     '\n'
                     '## Scope\n'
                     'The public repository contains the experiment notebook. It does not establish a '
                     'deployed service or a published benchmark result.',
      'category': 'AI/ML Research',
      'tech_stack': 'Python, YOLOv8, Jupyter Notebook',
      'github_url': 'https://github.com/nafizurnayem/Testing_Models',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['computer-vision', 'yolov8', 'leaf-detection', 'research']},
     {'slug': 'school-result-gpa-engine',
      'title': 'School Result Processing & GPA Engine',
      'summary': 'A rules-based school result processor with per-student GPA explanations, office '
                 'checking lists, and a Streamlit interface.',
      'description': '## Overview\n'
                     'A rules-based school result processor with per-student GPA explanations, office '
                     'checking lists, and a Streamlit interface.\n'
                     '\n'
                     '## What it includes\n'
                     '- A pure Python scoring engine with a five-tab Streamlit interface.\n'
                     '- Rule traces for optional subjects, practical failures, absences, and GPA '
                     'cancellation.\n'
                     '- CSV exports for results and independent office checking lists.\n'
                     '- Seventeen rule checks and documented verification against the hackathon '
                     'cases.\n'
                     '\n'
                     '## Scope\n'
                     'Built for LofiStack Hackathon problem P08. The official fixture is supplied '
                     'separately; a seeded cohort makes the interface usable without it.',
      'category': 'AI/ML Research',
      'tech_stack': 'Python, Streamlit, Decimal',
      'github_url': 'https://github.com/nafizurnayem/lsh26-t001-p08',
      'live_url': 'https://lsh26-t001-p08.streamlit.app/',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['python', 'streamlit', 'data-engineering', 'rules-engine', 'hackathon']},
     {'slug': 'esp32-smart-home-automation',
      'title': 'ESP32 Smart Home Automation',
      'summary': 'An ESP RainMaker prototype for lights, fan-speed control, and temperature/humidity '
                 'monitoring through multiple input methods.',
      'description': '## Overview\n'
                     'An ESP RainMaker prototype for lights, fan-speed control, and '
                     'temperature/humidity monitoring through multiple input methods.\n'
                     '\n'
                     '## What it includes\n'
                     '- Two light channels and four-speed fan control.\n'
                     '- Google Home, IR remote, manual switches, and RainMaker app control.\n'
                     '- DHT11 temperature and humidity monitoring.\n'
                     '- NVS state persistence, BLE/SoftAP provisioning, and OTA firmware updates.',
      'category': 'IoT & Robotics',
      'tech_stack': 'C++, ESP32, ESP RainMaker, Google Home, DHT11, NVS',
      'github_url': 'https://github.com/nafizurnayem/ESP32-Smart-Home-Automation',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['esp32', 'iot', 'home-automation', 'rainmaker']},
     {'slug': 'remote-pc-power-on',
      'title': 'Remote PC Power-On Prototype',
      'summary': 'An ESP8266 and Blynk prototype for remote PC power control using Wi-Fi and '
                 'Wake-on-LAN.',
      'description': '## Overview\n'
                     'An ESP8266 and Blynk prototype for remote PC power control using Wi-Fi and '
                     'Wake-on-LAN.\n'
                     '\n'
                     '## What it includes\n'
                     '- ESP8266 Wi-Fi connectivity and Blynk cloud integration.\n'
                     '- Virtual-pin handlers for control input and device status.\n'
                     '- An Arduino sketch that requires local network and Blynk configuration.\n'
                     '\n'
                     '## Scope\n'
                     'The CV describes the remote wake workflow; the public README identifies the '
                     'current sketch as a basic Blynk template. It is presented as a prototype rather '
                     'than a complete remote-management product.',
      'category': 'IoT & Robotics',
      'tech_stack': 'C++, ESP8266, Arduino, Blynk IoT, Wake-on-LAN',
      'github_url': 'https://github.com/nafizurnayem/Power_On_PC-remotely-from-anywhere',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['networking', 'cpp', 'automation', 'wake-on-lan']},
     {'slug': 'agrobot-autonomous-farming',
      'title': 'AgroBot — Farming Robot Prototype',
      'summary': 'An ESP32 farming robot with web-based remote control, ESP32-CAM streaming, and '
                 'automatic stopping when the control connection is lost.',
      'description': '## Overview\n'
                     'An ESP32 farming robot with web-based remote control, ESP32-CAM streaming, and '
                     'automatic stopping when the control connection is lost.\n'
                     '\n'
                     '## What it includes\n'
                     '- Remote movement controls and a live camera feed.\n'
                     '- Wi-Fi and hotspot network modes.\n'
                     '- Connection monitoring, emergency stop, and automatic motor stopping on link '
                     'loss.\n'
                     '- Documented chassis, wiring, motor control, and expansion plans.\n'
                     '\n'
                     '## Scope\n'
                     'The public repository separates the current remote-controlled build from planned '
                     'sensing, watering, obstacle detection, and GPS-assisted autonomy. The CV also '
                     'documents the associated 2025 precision-farming research.',
      'category': 'IoT & Robotics',
      'tech_stack': 'C++, ESP32, ESP32-CAM, L298N, PWM, Wi-Fi',
      'github_url': 'https://github.com/nafizurnayem/Agribot-Autonomous_Farming_Operator',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': True,
      'tags': ['robotics', 'esp32', 'esp32-cam', 'agriculture', 'embedded']},
     {'slug': 'pico-assistant-pc-control',
      'title': 'Mini PC Assistant — Pico Assistant',
      'summary': 'An ESP32-S3 desk companion connecting PC telemetry, remote wake/shutdown, a Flutter '
                 'app, and Home Assistant over MQTT.',
      'description': '## Overview\n'
                     'An ESP32-S3 desk companion connecting PC telemetry, remote wake/shutdown, a '
                     'Flutter app, and Home Assistant over MQTT.\n'
                     '\n'
                     '## What it includes\n'
                     '- An SPI display for CPU/GPU temperatures, load, memory, network usage, and '
                     'media status.\n'
                     '- Touch-based Wake-on-LAN, graceful shutdown requests, and physical volume '
                     'control.\n'
                     '- A .NET Windows service and a Python Linux agent.\n'
                     '- An optional Flutter companion app and Home Assistant dashboards.\n'
                     '- MQTT over TLS, device provisioning, and a documented message contract.\n'
                     '\n'
                     '## Scope\n'
                     'Power-on requires a PC configured for Wake-on-LAN. The repository includes '
                     'firmware, desktop agents, mobile code, hardware files, and integration '
                     'documentation.',
      'category': 'IoT & Robotics',
      'tech_stack': 'C++, ESP32-S3, Flutter, .NET, Python, MQTT/TLS, Home Assistant',
      'github_url': 'https://github.com/nafizurnayem/Mini_PC_Assistant',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': True,
      'tags': ['esp32-s3', 'mqtt', 'flutter', 'dotnet', 'home-assistant', 'embedded', 'tls']},
     {'slug': 'smart-solar-power-management',
      'title': 'Smart Solar Power Management',
      'summary': 'A low-cost ESP32 prototype for monitoring solar energy and configuring controlled '
                 'sharing between prosumer and consumer roles.',
      'description': '## Overview\n'
                     'A low-cost ESP32 prototype for monitoring solar energy and configuring '
                     'controlled sharing between prosumer and consumer roles.\n'
                     '\n'
                     '## What it includes\n'
                     '- Real-time voltage, current, power, and energy readings from INA219 sensors.\n'
                     '- A TFT display and device-hosted web interface.\n'
                     '- Prosumer and consumer views, adjustable pricing, usage settings, and cost '
                     'tracking.\n'
                     '- EEPROM-persisted settings, circuit documentation, and prototype photos.\n'
                     '\n'
                     '## Scope\n'
                     'A local prototype for demonstrating energy sharing. Cloud logging, history '
                     'charts, and more automated allocation are listed as future improvements.',
      'category': 'IoT & Robotics',
      'tech_stack': 'C++, ESP32, INA219, TFT Display, EEPROM, WiFiManager',
      'github_url': 'https://github.com/nafizurnayem/Smart_Solar_Power_Management-low-cost',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['esp32', 'solar', 'energy', 'iot', 'embedded']},
     {'slug': 'evershop-ecommerce',
      'title': 'EverShop — E-commerce Platform',
      'summary': 'A Next.js e-commerce application with customer shopping flows, an admin dashboard, '
                 'and checkout options for the Bangladeshi market.',
      'description': '## Overview\n'
                     'A Next.js e-commerce application with customer shopping flows, an admin '
                     'dashboard, and checkout options for the Bangladeshi market.\n'
                     '\n'
                     '## What it includes\n'
                     '- Product browsing, search/filtering, carts, wishlists, and reviews.\n'
                     '- Customer accounts, order placement, and order-history tracking.\n'
                     '- Admin workflows for products, inventory, users, and orders.\n'
                     '- BDT checkout flows with card, bank, bKash, and Nagad options.\n'
                     '\n'
                     '## Scope\n'
                     'The repository documents checkout validation and payment-option workflows; no '
                     'payment-provider certification or production transaction processing is claimed.',
      'category': 'Full-Stack Web',
      'tech_stack': 'Next.js, TypeScript, MongoDB, Tailwind CSS, JWT, Vercel',
      'github_url': 'https://github.com/nafizurnayem/E_Commerce_Website-EverShop-',
      'live_url': 'https://e-commerce-website-ever-shop.vercel.app',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['ecommerce', 'typescript', 'fullstack', 'nextjs', 'vercel']},
     {'slug': 'naf-portfolio-website',
      'title': 'Earlier Portfolio — Web Design Collection',
      'summary': 'An earlier portfolio and web-design collection built with static HTML/CSS, Tailwind '
                 'CSS, and Parcel.',
      'description': '## Overview\n'
                     'An earlier portfolio and web-design collection built with static HTML/CSS, '
                     'Tailwind CSS, and Parcel.\n'
                     '\n'
                     '## What it includes\n'
                     '- A collection of landing-page, card, button, and portfolio interface layouts.\n'
                     '- Parcel-based local preview and production builds.\n'
                     '- Design exploration across frontend, backend, graphics, and UI/UX topics.\n'
                     '\n'
                     '## Scope\n'
                     'This is the earlier portfolio repository. The current Next.js/FastAPI portfolio '
                     'is listed separately.',
      'category': 'Full-Stack Web',
      'tech_stack': 'HTML, CSS, JavaScript, Tailwind CSS, Parcel',
      'github_url': 'https://github.com/nafizurnayem/naf-portfolio-website',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['html', 'css', 'tailwind', 'parcel', 'portfolio']},
     {'slug': 'pharmashelf-expiry-audit',
      'title': 'PharmaShelf — Pharmacy Expiry Audit',
      'summary': 'A hackathon pharmacy inventory tool for identifying expired stock, reviewing value '
                 'at risk, and tracking supplier returns.',
      'description': '## Overview\n'
                     'A hackathon pharmacy inventory tool for identifying expired stock, reviewing '
                     'value at risk, and tracking supplier returns.\n'
                     '\n'
                     '## What it includes\n'
                     '- An Express API for medicine searches, dashboard metrics, and supplier '
                     'returns.\n'
                     '- A React web interface and a separate Streamlit analytics dashboard.\n'
                     '- Batch-return actions and value-at-risk reporting in BDT.\n'
                     '- A documented pharmacy benchmark dataset and backend tests.\n'
                     '\n'
                     '## Scope\n'
                     'Built as LofiStack Hackathon team T001 problem P02. It is an inventory-auditing '
                     'project rather than clinical decision software.',
      'category': 'Full-Stack Web',
      'tech_stack': 'TypeScript, Node.js, Express, React, Vite, Tailwind CSS, Python, Streamlit',
      'github_url': 'https://github.com/nafizurnayem/lsh26-t001-p02',
      'live_url': 'https://lsh26-t001-p02.vercel.app',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['typescript', 'react', 'express', 'streamlit', 'healthcare', 'hackathon']},
     {'slug': 'microjob-campus-marketplace',
      'title': 'MicroJob — Campus Freelance Marketplace',
      'summary': 'A team-built PHP/MySQL marketplace where students offer services and clients manage '
                 'orders; I implemented the student-facing section.',
      'description': '## Overview\n'
                     'A team-built PHP/MySQL marketplace where students offer services and clients '
                     'manage orders; I implemented the student-facing section.\n'
                     '\n'
                     '## What it includes\n'
                     '- Student, client, and administrator roles.\n'
                     '- Gig creation and approval, search, and an order lifecycle from placement to '
                     'completion.\n'
                     '- Order messaging, reviews, earnings, and withdrawal workflows.\n'
                     '- Simulated payment methods for bKash, Nagad, bank, and card flows.\n'
                     '\n'
                     '## Scope\n'
                     'Team contribution: student section. The repository credits other teammates for '
                     'the model/database, client/assets, and administrator sections; payments are '
                     'explicitly simulated.',
      'category': 'Full-Stack Web',
      'tech_stack': 'PHP, MySQL, HTML, CSS, JavaScript, AJAX',
      'github_url': 'https://github.com/nafizurnayem/Microjob-Campus-Freelance-Marketplace',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['php', 'mysql', 'marketplace', 'team-project', 'aiub']},
     {'slug': 'restaurant-management-system',
      'title': 'Restaurant Management System',
      'summary': 'A C# Windows Forms application for restaurant staff accounts, orders, menu items, '
                 'stock, customers, and sales reporting.',
      'description': '## Overview\n'
                     'A C# Windows Forms application for restaurant staff accounts, orders, menu '
                     'items, stock, customers, and sales reporting.\n'
                     '\n'
                     '## What it includes\n'
                     '- Separate administrator and staff interfaces.\n'
                     '- Order and cart workflows, menu management, and customer records.\n'
                     '- Inventory tracking, user administration, and sales reports.\n'
                     '- SQL Server LocalDB storage and documented Visual Studio setup.\n'
                     '\n'
                     '## Scope\n'
                     'A desktop coursework application. Local database files must be configured '
                     'separately.',
      'category': 'Academic / Coursework',
      'tech_stack': 'C#, .NET Framework, Windows Forms, SQL Server LocalDB',
      'github_url': 'https://github.com/nafizurnayem/Restaurant-Management-System',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['csharp', 'dotnet', 'winforms', 'sql-server', 'aiub']},
     {'slug': 'webtech-coursework',
      'title': 'Web Technologies Coursework',
      'summary': 'A collection of AIUB web-technology lab exercises spanning HTML, CSS, JavaScript, '
                 'and PHP login/session workflows.',
      'description': '## Overview\n'
                     'A collection of AIUB web-technology lab exercises spanning HTML, CSS, '
                     'JavaScript, and PHP login/session workflows.\n'
                     '\n'
                     '## What it includes\n'
                     '- HTML/CSS lab pages and JavaScript interaction exercises.\n'
                     '- A final PHP lab with login validation, logout, and dashboard views.\n'
                     '- A record of coursework practice in the Summer 2025–26 web technologies '
                     'course.\n'
                     '\n'
                     '## Scope\n'
                     'Coursework exercises, not a deployed standalone service.',
      'category': 'Academic / Coursework',
      'tech_stack': 'HTML, CSS, JavaScript, PHP',
      'github_url': 'https://github.com/nafizurnayem/Webtech-Summer-2025-26',
      'live_url': None,
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'tags': ['php', 'web', 'academic', 'aiub']},
     {'slug': 'reverse-cloud',
      'title': 'Reverse Cloud — AI-Powered Services Platform',
      'summary': 'A bilingual English/Bangla services platform with client and staff portals, project '
                 'workflows, and a FastAPI AI assistant.',
      'category': 'Full-Stack Web',
      'tech_stack': 'Next.js, TypeScript, FastAPI, Supabase, Docker, Cloudflare Tunnel',
      'github_url': 'https://github.com/nafizurnayem/reverse-cloud',
      'tags': ['nextjs', 'typescript', 'fastapi', 'supabase', 'ai', 'docker'],
      'description': '## Overview\n'
                     'A bilingual services platform bringing public service pages, client workflows, '
                     'and staff operations into one application.\n'
                     '\n'
                     '## What it includes\n'
                     '- English/Bangla pages with language-neutral URLs.\n'
                     '- Secure client and staff portals for projects, appointments, and payment '
                     'tracking.\n'
                     '- A FastAPI assistant service with tools, retrieval, and background jobs.\n'
                     '- Supabase authentication, database-backed staff roles, and row-level security.\n'
                     '- Docker-hosted web and AI services behind Cloudflare Tunnel with health checks '
                     'and rollback workflows.\n'
                     '\n'
                     '## My work\n'
                     'Built the platform described in my software-development and AI-engineering CVs. '
                     'The repository separates the web application, AI service, database migrations, '
                     'and hosting operations.',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': True,
      'live_url': 'https://reverse-cloud.dev/'},
     {'slug': 'virtual-game-controller',
      'title': 'Virtual Game Controller',
      'summary': 'A webcam-based controller that maps hand landmarks to steering, throttle, braking, '
                 'gear changes, and runner-game inputs.',
      'category': 'Image Processing & Computer Vision',
      'tech_stack': 'Python, MediaPipe, OpenCV',
      'github_url': 'https://github.com/nafizurnayem/Virtual_Game_Controller',
      'tags': ['python', 'mediapipe', 'opencv', 'gesture-control', 'computer-vision'],
      'description': '## Overview\n'
                     'Control keyboard-based games using hand gestures captured by a webcam.\n'
                     '\n'
                     '## What it includes\n'
                     '- Two-hand racing controls for steering, acceleration, and braking.\n'
                     '- Finger gestures for gear changes and a separate one-hand runner mode.\n'
                     '- Camera switching, mirroring, and an always-on-top preview window.\n'
                     '- A configurable steering dead zone to reduce jitter.\n'
                     '- Source setup instructions and Windows installer packaging.\n'
                     '\n'
                     '## How it works\n'
                     'MediaPipe tracks hand landmarks while OpenCV handles camera input and the '
                     'preview. Recognized gestures become keyboard actions for compatible games.',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': True,
      'live_url': None},
     {'slug': 'portfolio-web-application',
      'title': 'Portfolio Web Application',
      'summary': 'This portfolio: a Next.js/React frontend with project case studies and a modular '
                 'FastAPI backend for contact and administration.',
      'category': 'Full-Stack Web',
      'tech_stack': 'Next.js, React, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy',
      'github_url': 'https://github.com/nafizurnayem/nfr_web_portfolio',
      'tags': ['nextjs', 'react', 'fastapi', 'portfolio', 'typescript'],
      'description': '## Overview\n'
                     'A full-stack portfolio for presenting research, software projects, and '
                     'embedded-system work.\n'
                     '\n'
                     '## What it includes\n'
                     '- A responsive Next.js interface with dark/light themes and reduced-motion '
                     'support.\n'
                     '- Project search, category navigation, and detailed case-study pages.\n'
                     '- Public project and skill data that render without a running backend.\n'
                     '- A FastAPI backend for contact submissions, administration, and a labelled '
                     'demonstration endpoint.\n'
                     '- Browser regression tests for layout and interaction.\n'
                     '\n'
                     '## Scope\n'
                     'The plant-disease upload demo uses a deterministic placeholder scorer. It is not '
                     'presented as a deployed trained model.',
      'image_url': None,
      'image_credit': None,
      'status': 'published',
      'featured': False,
      'live_url': 'https://nfr-web-portfolio-beta.vercel.app'}]

    for entry in projects:
        tags = entry.pop("tags", [])
        project = Project(**entry)
        for label in tags:
            project.tags.append(ProjectTag(label=label))
        db.add(project)


def _ensure_blog_posts(db: Session) -> None:
    if db.query(BlogPost).count() > 0:
        return
    posts = [
        {
            "slug": "building-a-terminal-themed-portfolio",
            "title": "Building a Terminal-Themed Portfolio",
            "excerpt": "Notes on designing a portfolio that feels like a command center, not a resume.",
            "content": (
                "I wanted my portfolio to feel like a workstation rather than a brochure. This post "
                "walks through the visual language, type system, glass surfaces, and motion choices "
                "I used to make engineering feel tangible."
            ),
            "tags": "design, frontend, ux",
            "status": "published",
        },
        {
            "slug": "fastapi-security-checklist",
            "title": "A FastAPI Security Checklist I Actually Use",
            "excerpt": "Practical guardrails: schemas, rate limits, headers, and small habits that add up.",
            "content": (
                "Security tends to drift if it isn't part of the daily build loop. Here is the short "
                "checklist I run through whenever I ship a FastAPI service: input validation, "
                "headers, CORS, authentication, rate limiting, logging, and dependency hygiene."
            ),
            "tags": "fastapi, security, backend",
            "status": "published",
        },
        {
            "slug": "training-a-tiny-leaf-classifier",
            "title": "Training a Tiny Leaf Classifier",
            "excerpt": "Lessons from training a small CNN for plant disease detection on modest hardware.",
            "content": (
                "Big models are great, but small models you can iterate on are better. Here's how I "
                "trained a compact CNN for leaf-disease detection, what augmentations actually moved "
                "the needle, and how I packaged the model behind a FastAPI inference route."
            ),
            "tags": "ml, pytorch, computer-vision",
            "status": "published",
        },
    ]
    for entry in posts:
        db.add(BlogPost(**entry))


def seed_all(db: Session) -> None:
    _ensure_admin(db)
    _ensure_skills(db)
    _ensure_projects(db)
    _ensure_blog_posts(db)
    db.commit()
