import type { Guide } from "./guide-content";
// Editorially authored resources. These are informational guides, not official activation portals.
export const topicGuides: Guide[] = [
  {
    "slug": "router-setup",
    "title": "Connect and set up your Wi-Fi router",
    "seoTitle": "Connect and set up your Wi-Fi router",
    "description": "Get your new router connected and find the right Wi-Fi settings. Practical checks and guidance for Australian households.",
    "summary": "Get your new router connected and find the right Wi-Fi settings. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact your internet provider for activation or outages.",
    "audience": "Home",
    "category": "Wi-Fi & Internet",
    "steps": [
      {
        "title": "Connect the equipment",
        "body": "Connect the power supply and internet cable according to your router model’s manual. If you have a separate connection box, the cable from it usually goes into the router’s designated internet port. Confirm the correct port in your model’s diagram before plugging anything in."
      },
      {
        "title": "Check the connection status",
        "body": "Wait for the status lights and check their meaning in the official setup guide. Allow time for the equipment to finish starting up. A flashing light may be normal during startup; a light pattern is only meaningful alongside the specific model’s documentation."
      },
      {
        "title": "Join your own network",
        "body": "Open the Wi-Fi settings on your own device and select your router’s network. Enter the password privately. If you are setting up a new router, use the network name provided by the manufacturer or the settings you configured. Do not post a photo of the label containing the network password."
      },
      {
        "title": "Check internet access",
        "body": "Test the connection by opening a familiar website. A device may be connected to Wi-Fi even when the internet service is unavailable. Use your provider’s official status tool and note whether the issue affects every connected device."
      }
    ],
    "faqs": [
      {
        "title": "Do I need to activate my internet service first?",
        "body": "Ask your internet provider if your service is active. They handle account activation."
      },
      {
        "title": "Should I factory reset the router?",
        "body": "A reset can erase settings. Follow the manufacturer’s instructions and do not reset unnecessarily."
      }
    ],
    "sources": [
      {
        "title": "nbn: help and support",
        "url": "https://www.nbnco.com.au/support"
      },
      {
        "title": "nbn: network status",
        "url": "https://www.nbnco.com.au/support/network-status"
      }
    ],
    "diagram": [
      "Internet provider",
      "Router",
      "Your device"
    ],
    "referral": "Contact your internet provider for activation or outages."
  },
  {
    "slug": "wifi-not-connecting",
    "title": "Wi-Fi not connecting?",
    "seoTitle": "Wi-Fi not connecting?",
    "description": "Work through connection checks on your own device before seeking help. Practical checks and guidance for Australian households.",
    "summary": "Work through connection checks on your own device before seeking help. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact your provider if multiple devices cannot connect.",
    "audience": "Home",
    "category": "Wi-Fi & Internet",
    "steps": [
      {
        "title": "Check the device radios",
        "body": "Check that Wi-Fi is enabled and airplane mode is off. If your device has a separate wireless switch, check its documented position. Avoid changing unrelated networking options while you investigate; start with the simplest settings."
      },
      {
        "title": "Choose the right Wi-Fi network",
        "body": "Make sure you selected your own network, and enter its password privately if prompted. There may be several networks nearby with similar names. Compare the selected name against your own router or previous settings instead of guessing which network is yours."
      },
      {
        "title": "Restart carefully",
        "body": "Restart your device and router using the manufacturer’s instructions. Save active work first, particularly if you rely on an internet connection for calls or other important services. Restarting is not a factory reset and should not usually erase the router configuration."
      },
      {
        "title": "Compare another device",
        "body": "Check whether another device can connect; a wider problem may need your internet provider. Record whether the issue affects only one device or multiple devices in the same area. That information can help your provider or device manufacturer identify where to investigate next."
      }
    ],
    "faqs": [
      {
        "title": "Why can one device connect but another cannot?",
        "body": "The issue may involve the second device’s settings; compare the network selection and Wi-Fi settings."
      },
      {
        "title": "Does CyberShield know whether my network has a fault?",
        "body": "No. These are general checks, not a remote network diagnosis."
      }
    ],
    "sources": [
      {
        "title": "nbn: help and support",
        "url": "https://www.nbnco.com.au/support"
      },
      {
        "title": "nbn: network status",
        "url": "https://www.nbnco.com.au/support/network-status"
      }
    ],
    "diagram": [
      "Router",
      "Wi-Fi signal",
      "Your device"
    ],
    "referral": "Contact your provider if multiple devices cannot connect."
  },
  {
    "slug": "slow-wifi",
    "title": "Improve slow or unstable Wi-Fi",
    "seoTitle": "Improve slow or unstable Wi-Fi",
    "description": "Check your coverage and normal network use to narrow down a connection issue. Practical checks and guidance for Australian households.",
    "summary": "Check your coverage and normal network use to narrow down a connection issue. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact your internet provider for service speed or outages.",
    "audience": "Home",
    "category": "Wi-Fi & Internet",
    "steps": [
      {
        "title": "Compare different locations",
        "body": "Move closer to the router and compare the connection. Check the same device in its usual position and near the router. Walls, furniture and distance can affect wireless coverage; a single comparison is more useful than assuming a device fault."
      },
      {
        "title": "Review normal network use",
        "body": "Pause large downloads or streaming on devices you control, then test again. If other people rely on the connection, ask before pausing their activities. When practical, compare the same task under similar conditions so that changes in usage do not distort the result."
      },
      {
        "title": "Review provider information",
        "body": "Check the internet provider’s official service status. Use your provider’s own website or app for any outage or maintenance notices. A public status result cannot establish whether there is a problem with your individual connection."
      },
      {
        "title": "Record the pattern",
        "body": "If the issue continues, review router placement or consult your provider about service performance. Note approximate times, location and which devices are affected. Share these observations when you speak with the provider rather than buying equipment before the cause is understood."
      }
    ],
    "faqs": [
      {
        "title": "Will a new router always fix slow Wi-Fi?",
        "body": "Not necessarily; service performance, coverage and device conditions can all matter."
      },
      {
        "title": "Can you guarantee a faster connection?",
        "body": "No. Results depend on the actual equipment, service and environment."
      }
    ],
    "sources": [
      {
        "title": "nbn: help and support",
        "url": "https://www.nbnco.com.au/support"
      },
      {
        "title": "nbn: network status",
        "url": "https://www.nbnco.com.au/support/network-status"
      }
    ],
    "diagram": [
      "Internet service",
      "Router placement",
      "Connected device"
    ],
    "referral": "Contact your internet provider for service speed or outages."
  },
  {
    "slug": "new-device-setup",
    "title": "Set up a new computer or device",
    "seoTitle": "Set up a new computer or device",
    "description": "Get your device ready for everyday use using official setup tools. Practical checks and guidance for Australian households.",
    "summary": "Get your device ready for everyday use using official setup tools. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the manufacturer for warranty or official account activation.",
    "audience": "Home",
    "category": "Computers & Devices",
    "steps": [
      {
        "title": "Start with official setup",
        "body": "Charge or connect the device safely and follow its official setup instructions. Check that the supplied charger or power cable is intended for your model. Keep the packaging and official quick-start leaflet until the device is working as expected."
      },
      {
        "title": "Choose your preferences",
        "body": "Select your own language, region and network. Review the initial language, region and accessibility choices. Take your time with optional features and do not select settings just because they are preselected."
      },
      {
        "title": "Install official updates",
        "body": "Use the device maker’s official account and update tools. Keep passwords private. If updates need a restart, save work and allow the process to finish with a stable power supply. Avoid third-party driver or software bundles that claim to accelerate setup."
      },
      {
        "title": "Review privacy and backups",
        "body": "Review privacy settings and set up an appropriate backup method. Check which files and information you want backed up and where they will be stored. Verify that you can sign into any account used for backups before relying on it."
      }
    ],
    "faqs": [
      {
        "title": "Can I use my existing account?",
        "body": "Check the manufacturer’s official guidance for your product and account."
      },
      {
        "title": "Should I install software from a link someone sent?",
        "body": "Use the official store or publisher’s verified website instead."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      },
      {
        "title": "Australian Cyber Security Centre: software updates",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/keep-your-devices-and-software-up-to-date"
      }
    ],
    "diagram": [
      "New device",
      "Official updates",
      "Your settings"
    ],
    "referral": "Contact the manufacturer for warranty or official account activation."
  },
  {
    "slug": "slow-computer",
    "title": "Computer running slowly?",
    "seoTitle": "Computer running slowly?",
    "description": "Review simple device settings and routine maintenance options. Practical checks and guidance for Australian households.",
    "summary": "Review simple device settings and routine maintenance options. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the manufacturer for warranty, hardware faults or repair needs.",
    "audience": "Home",
    "category": "Computers & Devices",
    "steps": [
      {
        "title": "Restart after saving",
        "body": "Save your work and restart the device. Close the applications you are not using and save unsaved documents. Notice whether the problem affects the whole computer or happens only when you open a particular application."
      },
      {
        "title": "Check available space",
        "body": "Review available storage using the operating system’s settings. Use the built-in storage overview to identify large categories of files. Review anything you plan to remove and make a backup before deleting important personal data."
      },
      {
        "title": "Follow official update guidance",
        "body": "Install official operating system updates when appropriate. Check the supported update options for your operating system version. Some updates require time and a restart, so avoid interrupting them or installing them just before important work."
      },
      {
        "title": "Review apps selectively",
        "body": "Review applications you no longer need; avoid untrusted cleanup utilities. Do not remove unfamiliar system components or security software simply because they appear in a list. Consult the operating system vendor’s guidance or the application publisher when uncertain."
      }
    ],
    "faqs": [
      {
        "title": "Does a slow computer mean it is infected?",
        "body": "No. Many ordinary factors can slow down a computer. A symptom alone is not a diagnosis."
      },
      {
        "title": "Should I delete system files?",
        "body": "No. Use the operating system’s documented storage and application management tools."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      },
      {
        "title": "Australian Cyber Security Centre: software updates",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/keep-your-devices-and-software-up-to-date"
      }
    ],
    "diagram": [
      "Your computer",
      "Storage & updates",
      "Everyday apps"
    ],
    "referral": "Contact the manufacturer for warranty, hardware faults or repair needs."
  },
  {
    "slug": "device-settings",
    "title": "Review your device settings",
    "seoTitle": "Review your device settings",
    "description": "Find the official settings and help resources for your device. Practical checks and guidance for Australian households.",
    "summary": "Find the official settings and help resources for your device. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the device manufacturer for official product changes or warranty.",
    "audience": "Home",
    "category": "Computers & Devices",
    "steps": [
      {
        "title": "Identify the model",
        "body": "Identify the device model and software version without sharing serial numbers publicly. The model name helps you distinguish instructions intended for different devices. Keep serial numbers and other unique identifiers private unless an authorised manufacturer genuinely requires them."
      },
      {
        "title": "Review a specific feature",
        "body": "Open the settings area for the feature you want to review. Write down which setting or feature you want to change, such as display, accessibility or connectivity. Avoid changing several unrelated settings at the same time."
      },
      {
        "title": "Use the right manual",
        "body": "Consult the manufacturer’s official documentation for that feature. Look for the model and software version on official documentation, since menus may differ. If an option is not present, do not force a different procedure intended for another device."
      },
      {
        "title": "Document your next question",
        "body": "Write down the issue and the steps you tried before contacting assistance. Note what you expected to happen, what actually happened and whether it happens every time. A short list of observations is useful even if you decide to ask someone for help."
      }
    ],
    "faqs": [
      {
        "title": "Can I share a screenshot?",
        "body": "Only share non-sensitive details; redact personal information, passwords and codes."
      },
      {
        "title": "Do I need remote access?",
        "body": "No remote access is needed to use this guide."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      },
      {
        "title": "Australian Cyber Security Centre: software updates",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/keep-your-devices-and-software-up-to-date"
      }
    ],
    "diagram": [
      "Device model",
      "Settings",
      "Official documentation"
    ],
    "referral": "Contact the device manufacturer for official product changes or warranty."
  },
  {
    "slug": "printer-setup",
    "title": "Connect a printer to your device",
    "seoTitle": "Connect a printer to your device",
    "description": "Follow general connection steps and find the right official software. Practical checks and guidance for Australian households.",
    "summary": "Follow general connection steps and find the right official software. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the printer manufacturer for drivers, official setup instructions or warranty.",
    "audience": "Home",
    "category": "Printers",
    "steps": [
      {
        "title": "Prepare the printer",
        "body": "Check power, paper and the printer display or status lights. Check the display for setup prompts, and place the printer where you can safely access it. Consult its manual for initial ink, toner or paper installation rather than forcing parts into place."
      },
      {
        "title": "Choose a connection method",
        "body": "Use the printer’s official guide to connect by USB or to your own Wi-Fi network. If using Wi-Fi, follow the printer model’s instructions for joining your own network. Some models need initial configuration through the manufacturer’s official app or a direct cable."
      },
      {
        "title": "Find the printer on your device",
        "body": "On your computer or mobile device, open its printer settings or the manufacturer’s official app. Review the printer list on your device or use the official software recommended for the model. The Microsoft reference below is relevant to Windows; other operating systems have different instructions."
      },
      {
        "title": "Make a test print",
        "body": "Select the intended printer and try printing a non-sensitive test page. Use a simple page with no private information. If the test does not print, note whether the job reaches the printer and whether the printer itself shows a message."
      }
    ],
    "faqs": [
      {
        "title": "Where do I download a printer driver?",
        "body": "Use the printer manufacturer’s official website or the operating system’s built-in printer setup."
      },
      {
        "title": "Can I use any driver download page?",
        "body": "Avoid unfamiliar download sites. Check the official manufacturer address."
      }
    ],
    "sources": [
      {
        "title": "Microsoft: add or install a printer in Windows",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/add-or-install-a-printer-in-windows"
      },
      {
        "title": "Microsoft: troubleshoot an offline printer in Windows",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows"
      }
    ],
    "diagram": [
      "Printer",
      "USB or Wi-Fi",
      "Your device"
    ],
    "referral": "Contact the printer manufacturer for drivers, official setup instructions or warranty."
  },
  {
    "slug": "printer-quality",
    "title": "Improve print quality",
    "seoTitle": "Improve print quality",
    "description": "Review paper, ink or toner and documented printer maintenance options. Practical checks and guidance for Australian households.",
    "summary": "Review paper, ink or toner and documented printer maintenance options. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the manufacturer for consumables, warranty or physical repair.",
    "audience": "Home",
    "category": "Printers",
    "steps": [
      {
        "title": "Review paper settings",
        "body": "Check that the paper type matches the selected print settings. Check the paper packaging and compare its type with the selected print job settings. Different media, such as photo paper and standard office paper, may require different settings."
      },
      {
        "title": "Review consumables",
        "body": "Review ink or toner levels using the printer’s official controls. Check levels using the printer’s own display or the official app. Low supplies may be one reason for poor output, but a single print symptom does not establish which part is responsible."
      },
      {
        "title": "Follow documented maintenance",
        "body": "Consult the manufacturer’s guide for any built-in cleaning or alignment routine. Look up the correct cleaning or alignment instructions for your model. Do not dismantle the printer or repeatedly run maintenance operations beyond the manufacturer’s guidance."
      },
      {
        "title": "Compare the test result",
        "body": "Print a simple test page and compare the output. Print a suitable test page and note the location or pattern of the issue. If it persists, the manufacturer can use these observations to advise on supplies, servicing or warranty."
      }
    ],
    "faqs": [
      {
        "title": "Should I open or dismantle the printer?",
        "body": "Use only user-serviceable procedures documented by the manufacturer."
      },
      {
        "title": "What if print quality remains poor?",
        "body": "Check warranty and maintenance options with the printer manufacturer."
      }
    ],
    "sources": [
      {
        "title": "Microsoft: review print quality and paper settings",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/troubleshoot-slow-printing-issues-in-windows"
      },
      {
        "title": "Microsoft: add or install a printer in Windows",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/add-or-install-a-printer-in-windows"
      }
    ],
    "diagram": [
      "Paper & supplies",
      "Printer settings",
      "Test page"
    ],
    "referral": "Contact the manufacturer for consumables, warranty or physical repair."
  },
  {
    "slug": "printer-offline",
    "title": "Printer showing offline?",
    "seoTitle": "Printer showing offline?",
    "description": "Check the printer and the device sending the print job. Practical checks and guidance for Australian households.",
    "summary": "Check the printer and the device sending the print job. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the printer manufacturer for persistent printer errors.",
    "audience": "Home",
    "category": "Printers",
    "steps": [
      {
        "title": "Review printer status",
        "body": "Make sure the printer is powered on and there are no visible paper or error indicators. Look at the printer’s own display before changing computer settings. If the printer is requesting paper or showing a documented error, address that first using its model-specific instructions."
      },
      {
        "title": "Confirm the connection",
        "body": "Confirm the USB or Wi-Fi connection using the official manual. Check which connection you originally set up. A USB printer needs its documented cable connection; a wireless printer should be connected to the intended network according to its manual."
      },
      {
        "title": "Select the intended printer",
        "body": "Select the correct printer in your device’s printer settings. A device may display multiple saved printer names, including previously used printers. Verify the model or name before sending a test job so it does not reach the wrong printer."
      },
      {
        "title": "Review pending jobs",
        "body": "Review the print queue and follow official instructions to retry the job. Check the queue in the operating system and cancel only jobs you are authorised to cancel. Refer to the official Windows guidance below if applicable; other devices have their own procedures."
      }
    ],
    "faqs": [
      {
        "title": "Why does my device show multiple printers?",
        "body": "There may be saved or previous printer connections. Select the exact printer you intend to use."
      },
      {
        "title": "Does an offline printer mean a security issue?",
        "body": "No. An offline status alone does not establish a security problem."
      }
    ],
    "sources": [
      {
        "title": "Microsoft: add or install a printer in Windows",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/add-or-install-a-printer-in-windows"
      },
      {
        "title": "Microsoft: troubleshoot an offline printer in Windows",
        "url": "https://support.microsoft.com/en-au/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows"
      }
    ],
    "diagram": [
      "Your device",
      "Connection",
      "Printer"
    ],
    "referral": "Contact the printer manufacturer for persistent printer errors."
  },
  {
    "slug": "smart-tv-setup",
    "title": "Connect your Smart TV to the internet",
    "seoTitle": "Connect your Smart TV to the internet",
    "description": "Find the network settings for your television or streaming device. Practical checks and guidance for Australian households.",
    "summary": "Find the network settings for your television or streaming device. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact your TV manufacturer for official setup or hardware issues.",
    "audience": "Home",
    "category": "Smart TV & Streaming",
    "steps": [
      {
        "title": "Open the correct settings",
        "body": "Turn on the TV or streaming device and open its settings. Use the remote control or on-screen settings provided by your particular model. Menu labels vary; check the manual if you cannot find the network section."
      },
      {
        "title": "Check the supported connection",
        "body": "Use the manufacturer’s official network setup guide for your device model. Some televisions support both wired and wireless network connections, while others differ. Confirm the available connection types and requirements in the manufacturer’s own documentation."
      },
      {
        "title": "Connect to your network",
        "body": "Select your own Wi-Fi network or connect Ethernet if supported. For Wi-Fi, select your own network and enter its password yourself. Do not share the password on a support call or through a third-party website."
      },
      {
        "title": "Test an available feature",
        "body": "Test an existing app or the device’s built-in network check. Check an app already installed on the television or its own connection test. If only one streaming service fails, the issue may be specific to that service rather than Wi-Fi."
      }
    ],
    "faqs": [
      {
        "title": "Do I need a streaming subscription to connect Wi-Fi?",
        "body": "Wi-Fi connectivity and subscription access are separate. Your streaming provider sets subscription requirements."
      },
      {
        "title": "What if my TV cannot see the network?",
        "body": "Consult the model’s official network requirements and the router’s documentation."
      }
    ],
    "sources": [
      {
        "title": "Google TV: device setup example",
        "url": "https://support.google.com/googletv/answer/10050221?hl=en"
      },
      {
        "title": "Google TV: install apps example",
        "url": "https://support.google.com/googletv/answer/10050570?hl=en"
      }
    ],
    "diagram": [
      "Router",
      "Wi-Fi",
      "Smart TV"
    ],
    "referral": "Contact your TV manufacturer for official setup or hardware issues."
  },
  {
    "slug": "streaming-app-setup",
    "title": "Install and use a streaming app",
    "seoTitle": "Install and use a streaming app",
    "description": "Find the official app for your TV or streaming device. Practical checks and guidance for Australian households.",
    "summary": "Find the official app for your TV or streaming device. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the streaming service for subscriptions or account access.",
    "audience": "Home",
    "category": "Smart TV & Streaming",
    "steps": [
      {
        "title": "Check the supported device list",
        "body": "Check the streaming service’s official list of supported devices. Find the exact model and software version before choosing an app. A streaming service’s availability may depend on the device, country or subscription, so use its official help information."
      },
      {
        "title": "Use the built-in store",
        "body": "Open your device’s official app store and search for the service. Look for the publisher name and check that it matches the streaming provider. Avoid installing applications from unknown websites or following unsolicited download instructions."
      },
      {
        "title": "Follow the official sign-in",
        "body": "Install the official app and follow its own sign-in instructions. The correct app may use different sign-in methods for different devices. Follow the directions inside the official app and keep any passwords or verification information private."
      },
      {
        "title": "Confirm subscription access",
        "body": "Check subscription access directly in the service’s official account settings. If the app asks you to subscribe, review your own account with the provider first. Do not pay an unrelated third party to access an existing streaming subscription."
      }
    ],
    "faqs": [
      {
        "title": "Why is an app unavailable on my device?",
        "body": "Compatibility depends on the device model, location and service. Check the provider’s official compatibility information."
      },
      {
        "title": "Can CyberShield provide a streaming subscription?",
        "body": "No subscription is provided by this guide. Use the streaming service directly."
      }
    ],
    "sources": [
      {
        "title": "Google TV: device setup example",
        "url": "https://support.google.com/googletv/answer/10050221?hl=en"
      },
      {
        "title": "Google TV: install apps example",
        "url": "https://support.google.com/googletv/answer/10050570?hl=en"
      }
    ],
    "diagram": [
      "TV or streaming device",
      "Official app store",
      "Streaming service"
    ],
    "referral": "Contact the streaming service for subscriptions or account access."
  },
  {
    "slug": "streaming-activation-guide",
    "title": "Understand streaming device activation",
    "seoTitle": "Understand streaming device activation",
    "description": "Follow activation instructions directly from your streaming service. Practical checks and guidance for Australian households.",
    "summary": "Follow activation instructions directly from your streaming service. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the streaming provider directly for activation, subscriptions, login or billing.",
    "audience": "Home",
    "category": "Smart TV & Streaming",
    "steps": [
      {
        "title": "Start inside the official app",
        "body": "Open the official streaming app on your TV. Check that you have installed the actual service from an official store. The activation screen should come from that application, not a search ad or a separate third-party website."
      },
      {
        "title": "Verify the destination",
        "body": "If it displays a QR code or website address, follow only the instructions shown by the official app. If a QR code or address is displayed, confirm that the destination belongs to the streaming provider. If you are unsure, navigate to the service’s official site directly and locate its help instructions."
      },
      {
        "title": "Keep codes private",
        "body": "Enter any activation code only on the service’s official website or app. Only enter your code within the provider’s own activation flow. A third-party assistant does not need your streaming account password, payment card or verification code to explain general device settings."
      },
      {
        "title": "Go directly to official support",
        "body": "If activation fails, check the service’s official help centre or account page. If the code expires or activation is unsuccessful, use the provider’s help resources to obtain a fresh code or review the account. Do not assume the failure is a device or network security problem."
      }
    ],
    "faqs": [
      {
        "title": "Where do I enter my code?",
        "body": "Use only the official website or app identified by your streaming provider. CyberShield does not collect activation codes."
      },
      {
        "title": "Is the guide an official activation portal?",
        "body": "No. It is independent information, not the streaming provider’s sign-in or activation service."
      }
    ],
    "sources": [
      {
        "title": "Google TV: official device setup example",
        "url": "https://support.google.com/googletv/answer/10050221"
      },
      {
        "title": "Australian Cyber Security Centre: personal cyber security handbook",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook"
      }
    ],
    "diagram": [
      "Official TV app",
      "Provider website",
      "Your own account"
    ],
    "referral": "Contact the streaming provider directly for activation, subscriptions, login or billing."
  },
  {
    "slug": "network-settings-review",
    "title": "Review your home network settings",
    "seoTitle": "Review your home network settings",
    "description": "Understand what your own router and devices can tell you. Practical checks and guidance for Australian households.",
    "summary": "Understand what your own router and devices can tell you. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Use your router manufacturer’s documentation; report confirmed incidents to appropriate services.",
    "audience": "Home and business",
    "category": "Network security",
    "steps": [
      {
        "title": "Find documentation for your router",
        "body": "Identify your router model and consult its official administrative guide. Choose documentation from the device maker or internet provider. Administrative interfaces vary, and incorrect changes can interrupt access for other people using the network."
      },
      {
        "title": "Review what the router shows",
        "body": "Review the network and connected-device list using the router’s official interface. Identify devices by comparing the list with equipment that belongs to your household or business. Avoid assuming an unfamiliar name represents an unauthorised user; names and identifiers are not always intuitive."
      },
      {
        "title": "Observe before changing settings",
        "body": "Compare device names with equipment you own; unfamiliar names alone do not prove a threat. Record the device name or time of an unexpected observation without publishing private network information. A list of connected devices is not a complete security assessment."
      },
      {
        "title": "Request appropriate guidance",
        "body": "Document concerns and ask your provider or an appropriate professional for advice. For problems related to the internet service, contact your provider. For a specific security concern, describe the observable facts and avoid sharing passwords or granting access to unknown requests."
      }
    ],
    "faqs": [
      {
        "title": "Does an unfamiliar device name mean someone hacked my network?",
        "body": "No. Devices may use unfamiliar or changing names. Further context is needed."
      },
      {
        "title": "Does this web page scan my network?",
        "body": "No. It provides general information and performs no device or network scan."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: personal cyber security handbook",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook"
      },
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      }
    ],
    "diagram": [
      "Your router",
      "Connected devices",
      "Official settings"
    ],
    "referral": "Use your router manufacturer’s documentation; report confirmed incidents to appropriate services."
  },
  {
    "slug": "secure-home-wifi",
    "title": "Improve your home Wi-Fi security",
    "seoTitle": "Improve your home Wi-Fi security",
    "description": "Review basic router and connected-device security settings. Practical checks and guidance for Australian households.",
    "summary": "Review basic router and connected-device security settings. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Consult the manufacturer or provider before changing unfamiliar network settings.",
    "audience": "Home and business",
    "category": "Network security",
    "steps": [
      {
        "title": "Use the official configuration guide",
        "body": "Use your router’s official settings guide to review available security options. Identify your router model, then review the security modes and settings it supports. Make changes only to a network you own or are authorised to administer."
      },
      {
        "title": "Review your password practices",
        "body": "Choose a strong, unique network password and keep it private. Choose a unique password and store it in a secure place. Changing network credentials will generally require reconnecting devices that used the previous details."
      },
      {
        "title": "Check manufacturer updates",
        "body": "Review manufacturer-provided firmware update guidance. Look for the manufacturer’s instructions for your exact model and software version. Avoid firmware from third-party download sites, and do not disconnect equipment during an official update process."
      },
      {
        "title": "Consider access for guests",
        "body": "Consider a separate guest network if supported and appropriate. If your model offers a guest network, check the manual to understand how it separates access. Consider which devices and services guests genuinely need to use."
      }
    ],
    "faqs": [
      {
        "title": "Should I change my router password?",
        "body": "Follow the official guide and be prepared to reconnect your own devices if necessary."
      },
      {
        "title": "Does changing a password guarantee protection?",
        "body": "No. Security involves multiple factors and cannot be guaranteed."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: personal cyber security handbook",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook"
      },
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      }
    ],
    "diagram": [
      "Router settings",
      "Secure Wi-Fi",
      "Connected devices"
    ],
    "referral": "Consult the manufacturer or provider before changing unfamiliar network settings."
  },
  {
    "slug": "digital-security-checklist",
    "title": "Everyday digital security checklist",
    "seoTitle": "Everyday digital security checklist",
    "description": "Review practical security habits without assuming anything is wrong. Practical checks and guidance for Australian households.",
    "summary": "Review practical security habits without assuming anything is wrong. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. For suspected cybercrime in Australia, consult cyber.gov.au.",
    "audience": "Home and business",
    "category": "Network security",
    "steps": [
      {
        "title": "Review supported software",
        "body": "Apply official software and device updates when available. Check update settings on the devices and applications you regularly use. Follow official update instructions and plan for restarts where work or accessibility requirements may be affected."
      },
      {
        "title": "Review account sign-in options",
        "body": "Review unique passwords and multi-factor authentication options on your accounts. Begin with email and other accounts that are used for recovery. Use the provider’s own security settings, and make sure you understand the available recovery methods before changing them."
      },
      {
        "title": "Make a backup plan",
        "body": "Keep backups of important information. Decide which photos, documents or other information matter most to you. Choose a backup method you understand and periodically check that the information can actually be accessed."
      },
      {
        "title": "Recognise unsolicited requests",
        "body": "Treat unsolicited messages and requests for financial information carefully. Pause before following unexpected links or messages requesting access. Contact an organisation using a known official address or phone number instead of relying on details supplied in the unexpected message."
      }
    ],
    "faqs": [
      {
        "title": "Is this a security scan?",
        "body": "No. This is general educational guidance and cannot determine whether your device is compromised."
      },
      {
        "title": "Where can I report suspicious activity?",
        "body": "Use official reporting channels appropriate to your country and situation."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: personal cyber security handbook",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook"
      },
      {
        "title": "Australian Cyber Security Centre: secure your devices",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-devices"
      }
    ],
    "diagram": [
      "Device updates",
      "Account protection",
      "Backups"
    ],
    "referral": "For suspected cybercrime in Australia, consult cyber.gov.au."
  },
  {
    "slug": "secure-online-account",
    "title": "Improve your online account security",
    "seoTitle": "Improve your online account security",
    "description": "Review your own accounts using official security settings. Practical checks and guidance for Australian households.",
    "summary": "Review your own accounts using official security settings. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact your account provider for account access or suspicious sign-in activity.",
    "audience": "Home",
    "category": "Account security",
    "steps": [
      {
        "title": "Visit the official account",
        "body": "Open the account provider’s official app or website directly. Use a known website address, bookmark or official app. Avoid signing in through a link that was sent unexpectedly or a page that claims to act on behalf of your account provider."
      },
      {
        "title": "Review available security options",
        "body": "Review password and multi-factor authentication settings. Look for multi-factor authentication or passkeys in the provider’s own security settings. Keep your recovery options available and consult official instructions for changes you are unfamiliar with."
      },
      {
        "title": "Review account activity",
        "body": "Check recent account activity using the provider’s official tools. Use the provider’s account activity or security page if available. Consider whether the entries match your own devices and usage; an unfamiliar label alone may not tell you what happened."
      },
      {
        "title": "Keep recovery information private",
        "body": "Review recovery options and maintain access to your own recovery information privately. Check that the recovery email or phone number belongs to you and is accessible. Do not provide such information to someone who has not been authorised to handle the account."
      }
    ],
    "faqs": [
      {
        "title": "Can I share a one-time code with a technician?",
        "body": "No. Keep passwords, recovery codes and one-time codes private."
      },
      {
        "title": "Can this guide detect a compromised account?",
        "body": "No. Use the account provider’s official security tools and support channels."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: secure online activity",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-online-activity"
      },
      {
        "title": "Australian Cyber Security Centre: core cyber security tips",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/core-cyber-security-tips"
      }
    ],
    "diagram": [
      "Your account",
      "Security settings",
      "Recovery options"
    ],
    "referral": "Contact your account provider for account access or suspicious sign-in activity."
  },
  {
    "slug": "online-privacy-settings",
    "title": "Review online privacy settings",
    "seoTitle": "Review online privacy settings",
    "description": "Take control of the information you share through online services. Practical checks and guidance for Australian households.",
    "summary": "Take control of the information you share through online services. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the relevant service for access or removal requests.",
    "audience": "Home",
    "category": "Account security",
    "steps": [
      {
        "title": "Find the provider’s privacy controls",
        "body": "Open your account provider’s official privacy settings. Go directly to the service’s official site or app, rather than an unfamiliar link. Look for help explaining what each setting controls before making changes."
      },
      {
        "title": "Review profile visibility",
        "body": "Review profile visibility and audience settings. Consider who can see photos, contact information or posts. Review the settings with your intended audience in mind, rather than assuming one privacy option applies to every service."
      },
      {
        "title": "Review linked applications",
        "body": "Check which apps or services have access to your account using official controls. Check the official account controls for connections granted to third-party apps. Before removing a connection, consider whether you still rely on it for a legitimate service."
      },
      {
        "title": "Review device permissions",
        "body": "Review permission settings on your devices and remove unnecessary permissions where appropriate. Consider whether apps need access to features such as location, camera or microphone. Follow the operating system’s own guidance and allow permissions only when needed for the feature you want."
      }
    ],
    "faqs": [
      {
        "title": "Does private browsing make everything anonymous?",
        "body": "No. Its effect varies; it does not guarantee anonymity."
      },
      {
        "title": "How can I remove account data?",
        "body": "Use your account provider’s official privacy and data controls."
      }
    ],
    "sources": [
      {
        "title": "Australian Cyber Security Centre: secure online activity",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-online-activity"
      },
      {
        "title": "Australian Cyber Security Centre: core cyber security tips",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/core-cyber-security-tips"
      }
    ],
    "diagram": [
      "Your account",
      "Privacy settings",
      "App permissions"
    ],
    "referral": "Contact the relevant service for access or removal requests."
  },
  {
    "slug": "account-access-guidance",
    "title": "Get guidance on account access",
    "seoTitle": "Get guidance on account access",
    "description": "Understand how to find and use an account provider’s official recovery process. Practical checks and guidance for Australian households.",
    "summary": "Understand how to find and use an account provider’s official recovery process. Use the checklist as a general starting point and refer to official instructions for your exact equipment or account. Contact the account provider directly for recovery or access problems.",
    "audience": "Home",
    "category": "Account security",
    "steps": [
      {
        "title": "Use a known official destination",
        "body": "Navigate directly to the account provider’s official website or app. Type the provider’s known address or open its official app. Avoid third-party pages claiming to recover an account or requesting verification information outside the provider’s process."
      },
      {
        "title": "Choose the official recovery flow",
        "body": "Select its official sign-in or recovery option. Check that you are recovering the correct account. Different providers use different recovery options, so follow the instructions displayed by your own provider rather than a generic process."
      },
      {
        "title": "Complete verification privately",
        "body": "Complete verification privately using the methods the provider makes available. Only enter required information in the provider’s official process. Never transfer a verification code, password or recovery code to a person offering independent help."
      },
      {
        "title": "Use the provider’s own assistance",
        "body": "Contact the provider directly if you cannot complete recovery. If recovery continues to fail, consult the official help centre or support contact. An independent technician cannot override a provider’s ownership checks or promise to restore access."
      }
    ],
    "faqs": [
      {
        "title": "Can CyberShield reset my account password?",
        "body": "No. Account recovery is controlled by the account provider."
      },
      {
        "title": "Should I provide a password or verification code?",
        "body": "No. Never share passwords, recovery codes or one-time verification codes with a third party."
      }
    ],
    "sources": [
      {
        "title": "Google Account Help: example of official account recovery",
        "url": "https://support.google.com/accounts/answer/7299973"
      },
      {
        "title": "Australian Cyber Security Centre: secure online activity",
        "url": "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/secure-your-online-activity"
      }
    ],
    "diagram": [
      "Official sign-in",
      "Account recovery",
      "Your verified account"
    ],
    "referral": "Contact the account provider directly for recovery or access problems."
  }
];
