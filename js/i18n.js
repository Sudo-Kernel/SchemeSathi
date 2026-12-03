// Lightweight text localization for the static GitHub Pages build.
(function () {
  "use strict";

  const messages = {
    "Home": ["Home", "ಮುಖಪುಟ", "होम"],
    "Find opportunities": ["Find opportunities", "ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ", "अवसर खोजें"],
    "Opportunity index": ["Opportunity index", "ಅವಕಾಶಗಳ ಸೂಚಿ", "अवसर सूची"],
    "Saved routes": ["Saved routes", "ಉಳಿಸಿದ ಮಾರ್ಗಗಳು", "सहेजे गए अवसर"],
    "Data desk": ["Data desk", "ಡೇಟಾ ವಿಭಾಗ", "डेटा डेस्क"],
    "Main navigation": ["Main navigation", "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್", "मुख्य नेविगेशन"],
    "Menu": ["Menu", "ಮೆನು", "मेन्यू"],
    "Open command palette": ["Open command palette", "ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್ ತೆರೆಯಿರಿ", "कमांड पैलेट खोलें"],
    "Quick navigation": ["Quick navigation", "ತ್ವರಿತ ನ್ಯಾವಿಗೇಶನ್", "त्वरित नेविगेशन"],
    "Close command palette": ["Close command palette", "ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್ ಮುಚ್ಚಿ", "कमांड पैलेट बंद करें"],
    "Search scholarships or actions": ["Search scholarships or actions", "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಥವಾ ಕ್ರಿಯೆಗಳನ್ನು ಹುಡುಕಿ", "छात्रवृत्ति या कार्रवाई खोजें"],
    "Search scholarships, providers or actions": ["Search scholarships, providers or actions", "ವಿದ್ಯಾರ್ಥಿವೇತನ, ಒದಗಿಸುವವರು ಅಥವಾ ಕ್ರಿಯೆಗಳನ್ನು ಹುಡುಕಿ", "छात्रवृत्ति, प्रदाता या कार्रवाई खोजें"],
    "↑ ↓ move · Enter select · Esc close": ["↑ ↓ move · Enter select · Esc close", "↑ ↓ ಸರಿಸಿ · Enter ಆಯ್ಕೆ · Esc ಮುಚ್ಚಿ", "↑ ↓ चलें · Enter चुनें · Esc बंद करें"],
    "No matching scholarships or actions.": ["No matching scholarships or actions.", "ಹೊಂದುವ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಥವಾ ಕ್ರಿಯೆಗಳಿಲ್ಲ.", "कोई मिलती छात्रवृत्ति या कार्रवाई नहीं।"],
    "Toggle theme": ["Toggle theme", "ಥೀಮ್ ಬದಲಿಸಿ", "थीम बदलें"],
    "Switch between the paper map and night atlas": ["Switch between the paper map and night atlas", "ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ನಕ್ಷೆಯ ನಡುವೆ ಬದಲಿಸಿ", "दिन और रात के नक्शे के बीच बदलें"],
    "Edit my profile": ["Edit my profile", "ನನ್ನ ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ", "मेरी प्रोफ़ाइल संपादित करें"],
    "Update your student details": ["Update your student details", "ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ", "छात्र विवरण अपडेट करें"],
    "Choose English, Kannada or Hindi": ["Choose English, Kannada or Hindi", "ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಅಥವಾ ಹಿಂದಿ ಆಯ್ಕೆಮಾಡಿ", "अंग्रेज़ी, कन्नड़ या हिंदी चुनें"],
    "Change language": ["Change language", "ಭಾಷೆ ಬದಲಿಸಿ", "भाषा बदलें"],
    "English": ["English", "ಇಂಗ್ಲಿಷ್", "अंग्रेज़ी"],
    "Language": ["Language", "ಭಾಷೆ", "भाषा"],
    "Profile steps": ["Profile steps", "ಪ್ರೊಫೈಲ್ ಹಂತಗಳು", "प्रोफ़ाइल चरण"],
    "Select annual family income": ["Select annual family income", "ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ ಆಯ್ಕೆಮಾಡಿ", "वार्षिक पारिवारिक आय चुनें"],
    "SchemeSathi home": ["SchemeSathi home", "SchemeSathi ಮುಖಪುಟ", "SchemeSathi होम"],
    "Theme": ["Theme", "ಥೀಮ್", "थीम"],
    "FIELD NOTE": ["FIELD NOTE", "ಕ್ಷೇತ್ರ ಟಿಪ್ಪಣಿ", "मैदानी टिप्पणी"],
    "SchemeSathi — Find your way forward": ["SchemeSathi — Find your way forward", "SchemeSathi — ನಿಮ್ಮ ಮುಂದಿನ ದಾರಿ", "SchemeSathi — आगे का रास्ता"],
    "Find opportunities — SchemeSathi": ["Find opportunities — SchemeSathi", "ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ — SchemeSathi", "अवसर खोजें — SchemeSathi"],
    "Browse scholarships — SchemeSathi": ["Browse scholarships — SchemeSathi", "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನೋಡಿ — SchemeSathi", "छात्रवृत्तियाँ देखें — SchemeSathi"],
    "Opportunity details — SchemeSathi": ["Opportunity details — SchemeSathi", "ಅವಕಾಶದ ವಿವರಗಳು — SchemeSathi", "अवसर का विवरण — SchemeSathi"],
    "Saved scholarships — SchemeSathi": ["Saved scholarships — SchemeSathi", "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು — SchemeSathi", "सहेजी छात्रवृत्तियाँ — SchemeSathi"],
    "Admin demo — SchemeSathi": ["Admin demo — SchemeSathi", "ನಿರ್ವಾಹಕ ಡೆಮೊ — SchemeSathi", "व्यवस्थापक डेमो — SchemeSathi"],
    "Switch to light theme": ["Switch to light theme", "ಬೆಳಕಿನ ಥೀಮ್‌ಗೆ ಬದಲಿಸಿ", "लाइट थीम पर जाएँ"],
    "Switch to dark theme": ["Switch to dark theme", "ಕತ್ತಲಿನ ಥೀಮ್‌ಗೆ ಬದಲಿಸಿ", "डार्क थीम पर जाएँ"],
    "Prototype with sample data. Always verify scholarship details and eligibility on the official portal.": ["Prototype with sample data. Always verify scholarship details and eligibility on the official portal.", "ಇದು ಮಾದರಿ ದತ್ತಾಂಶದ ಪ್ರೋಟೋಟೈಪ್. ವಿದ್ಯಾರ್ಥಿವೇತನದ ವಿವರ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "यह नमूना डेटा वाला प्रोटोटाइप है। छात्रवृत्ति का विवरण और पात्रता आधिकारिक पोर्टल पर जाँचें।"],
    "A field guide to scholarships and education schemes.": ["A field guide to scholarships and education schemes.", "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ ಯೋಜನೆಗಳ ಮಾರ್ಗದರ್ಶಿ.", "छात्रवृत्ति और शिक्षा योजनाओं की मार्गदर्शिका।"],
    "Built as a student project.": ["Built as a student project.", "ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆಯಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.", "छात्र परियोजना के रूप में बनाया गया।"],
    "A map for the next step": ["A map for the next step", "ಮುಂದಿನ ಹೆಜ್ಜೆಯ ನಕ್ಷೆ", "अगले कदम का नक्शा"],
    "Good support can change": ["Good support can change", "ಉತ್ತಮ ಬೆಂಬಲ ಬದಲಾಯಿಸಬಹುದು", "अच्छा सहयोग बदल सकता है"],
    "where you go.": ["where you go.", "ನೀವು ತಲುಪುವ ದಿಕ್ಕನ್ನು.", "आपकी दिशा।"],
    "Scholarships are out there. SchemeSathi helps you trace a path through them—one student profile, one opportunity at a time.": ["Scholarships are out there. SchemeSathi helps you trace a path through them—one student profile, one opportunity at a time.", "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿವೆ. SchemeSathi ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುವ ಅವಕಾಶಗಳ ದಾರಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.", "छात्रवृत्तियाँ उपलब्ध हैं। SchemeSathi आपकी छात्र प्रोफ़ाइल के अनुसार अवसरों का रास्ता दिखाता है।"],
    "Map my opportunities": ["Map my opportunities", "ನನ್ನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ", "मेरे अवसर खोजें"],
    "Explore all listings": ["Explore all listings", "ಎಲ್ಲಾ ಪಟ್ಟಿಗಳನ್ನು ನೋಡಿ", "सभी अवसर देखें"],
    "Free to explore": ["Free to explore", "ಉಚಿತವಾಗಿ ಅನ್ವೇಷಿಸಿ", "खोजने के लिए मुफ़्त"],
    "No account required": ["No account required", "ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ", "खाते की ज़रूरत नहीं"],
    "An opportunity map": ["An opportunity map", "ಅವಕಾಶಗಳ ನಕ್ಷೆ", "अवसरों का नक्शा"],
    "A student's profile connects across a branching path to scholarships and education schemes.": ["A student's profile connects across a branching path to scholarships and education schemes.", "ವಿದ್ಯಾರ್ಥಿಯ ಪ್ರೊಫೈಲ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ ಯೋಜನೆಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.", "छात्र की प्रोफ़ाइल छात्रवृत्तियों और शिक्षा योजनाओं से जुड़ती है।"],
    "YOUR START": ["YOUR START", "ನಿಮ್ಮ ಆರಂಭ", "आपकी शुरुआत"],
    "NEW PATH": ["NEW PATH", "ಹೊಸ ದಾರಿ", "नई राह"],
    "INDIA · EDUCATION ATLAS": ["INDIA · EDUCATION ATLAS", "ಭಾರತ · ಶಿಕ್ಷಣ ಅಟ್ಲಾಸ್", "भारत · शिक्षा एटलस"],
    "SCHOLARSHIPS": ["SCHOLARSHIPS", "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು", "छात्रवृत्तियाँ"],
    "Your profile": ["Your profile", "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್", "आपकी प्रोफ़ाइल"],
    "Start where you are": ["Start where you are", "ನೀವು ಇರುವಲ್ಲಿಂದ ಆರಂಭಿಸಿ", "जहाँ हैं वहीं से शुरू करें"],
    "Possible routes": ["Possible routes", "ಸಂಭಾವ್ಯ ಮಾರ್ಗಗಳು", "संभावित रास्ते"],
    "Follow what fits": ["Follow what fits", "ಹೊಂದುವುದನ್ನು ಅನುಸರಿಸಿ", "उपयुक्त अवसर चुनें"],
    "Next opportunity": ["Next opportunity", "ಮುಂದಿನ ಅವಕಾಶ", "अगला अवसर"],
    "Verify at the source": ["Verify at the source", "ಮೂಲದಲ್ಲೇ ಪರಿಶೀಲಿಸಿ", "आधिकारिक स्रोत पर जाँचें"],
    "A student-first guide to education support": ["A student-first guide to education support", "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶಿಕ್ಷಣ ಸಹಾಯದ ಮಾರ್ಗದರ್ಶಿ", "छात्रों के लिए शिक्षा सहायता मार्गदर्शिका"],
    "EXPLORE WITH CLARITY": ["EXPLORE WITH CLARITY", "ಸ್ಪಷ್ಟವಾಗಿ ಅನ್ವೇಷಿಸಿ", "स्पष्टता से खोजें"],
    "scholarships & schemes": ["scholarships & schemes", "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಯೋಜನೆಗಳು", "छात्रवृत्ति और योजनाएँ"],
    "providers represented": ["providers represented", "ಒದಗಿಸುವವರು", "प्रदाता"],
    "states represented": ["states represented", "ರಾಜ್ಯಗಳು", "राज्य"],
    "Compare what is known, then review each official notice.": ["Compare what is known, then review each official notice.", "ತಿಳಿದಿರುವುದನ್ನು ಹೋಲಿಸಿ, ನಂತರ ಅಧಿಕೃತ ಸೂಚನೆ ಪರಿಶೀಲಿಸಿ.", "ज्ञात जानकारी की तुलना करें, फिर आधिकारिक सूचना देखें।"],
    "Selected routes": ["Selected routes", "ಆಯ್ದ ಮಾರ್ಗಗಳು", "चुने हुए अवसर"],
    "Start with a few places to look.": ["Start with a few places to look.", "ಪರಿಶೀಲಿಸಲು ಕೆಲವು ಸ್ಥಳಗಳಿಂದ ಆರಂಭಿಸಿ.", "कुछ अवसरों से शुरुआत करें।"],
    "A selection of scholarships and education schemes, with clear links to their official sources.": ["A selection of scholarships and education schemes, with clear links to their official sources.", "ಅಧಿಕೃತ ಮೂಲಗಳ ಸ್ಪಷ್ಟ ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ ಆಯ್ದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ ಯೋಜನೆಗಳು.", "आधिकारिक स्रोतों के स्पष्ट लिंक के साथ चुनी हुई छात्रवृत्तियाँ और योजनाएँ।"],
    "Open the full index": ["Open the full index", "ಪೂರ್ಣ ಸೂಚಿ ತೆರೆಯಿರಿ", "पूरी सूची खोलें"],
    "A useful way in": ["A useful way in", "ಉಪಯುಕ್ತ ಆರಂಭ", "एक उपयोगी शुरुआत"],
    "From your starting point to the right source.": ["From your starting point to the right source.", "ನಿಮ್ಮ ಆರಂಭದಿಂದ ಸರಿಯಾದ ಮೂಲದವರೆಗೆ.", "आपकी शुरुआत से सही स्रोत तक।"],
    "SchemeSathi gives you a clear first look. The final word always belongs to the official scheme portal.": ["SchemeSathi gives you a clear first look. The final word always belongs to the official scheme portal.", "SchemeSathi ಸ್ಪಷ್ಟವಾದ ಮೊದಲ ನೋಟ ನೀಡುತ್ತದೆ. ಅಂತಿಮ ಮಾಹಿತಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.", "SchemeSathi शुरुआती जानकारी देता है। अंतिम जानकारी के लिए आधिकारिक पोर्टल देखें।"],
    "Mark your starting point": ["Mark your starting point", "ನಿಮ್ಮ ಆರಂಭವನ್ನು ಗುರುತಿಸಿ", "अपनी शुरुआत दर्ज करें"],
    "Share your state, studies and other useful details.": ["Share your state, studies and other useful details.", "ರಾಜ್ಯ, ಅಧ್ಯಯನ ಮತ್ತು ಅಗತ್ಯ ವಿವರಗಳನ್ನು ನೀಡಿ.", "अपना राज्य, पढ़ाई और ज़रूरी विवरण दें।"],
    "Trace possible routes": ["Trace possible routes", "ಸಂಭಾವ್ಯ ಮಾರ್ಗಗಳನ್ನು ಹುಡುಕಿ", "संभावित रास्ते खोजें"],
    "Compare your profile with what a listing actually tells us.": ["Compare your profile with what a listing actually tells us.", "ಪಟ್ಟಿಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ಮಾಹಿತಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಹೋಲಿಸಿ.", "सूची में दी गई जानकारी से अपनी प्रोफ़ाइल की तुलना करें।"],
    "Confirm at the source": ["Confirm at the source", "ಮೂಲದಲ್ಲೇ ದೃಢಪಡಿಸಿ", "आधिकारिक स्रोत से पुष्टि करें"],
    "Check current requirements, dates and amounts on the official portal.": ["Check current requirements, dates and amounts on the official portal.", "ಪ್ರಸ್ತುತ ಅರ್ಹತೆ, ದಿನಾಂಕ ಮತ್ತು ಮೊತ್ತವನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "वर्तमान पात्रता, तारीख़ और राशि आधिकारिक पोर्टल पर जाँचें।"],
    "A map of scholarship matches around your profile": ["A map of scholarship matches around your profile", "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ನಕ್ಷೆ", "आपकी प्रोफ़ाइल से मेल खाते अवसरों का नक्शा"],
    "Click to watch points gather and connect. This is a decorative preview, not a live search.": ["Click to watch points gather and connect. This is a decorative preview, not a live search.", "ಬಿಂದುಗಳು ಸೇರಿ ಸಂಪರ್ಕಗೊಳ್ಳುವುದನ್ನು ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ. ಇದು ಅಲಂಕಾರಿಕ ಪೂರ್ವವೀಕ್ಷಣೆ; ನೇರ ಹುಡುಕಾಟವಲ್ಲ.", "बिंदुओं को जुड़ते देखने के लिए क्लिक करें। यह सजावटी पूर्वावलोकन है, लाइव खोज नहीं।"],
    "A clearer way to compare": ["A clearer way to compare", "ಹೋಲಿಸಲು ಸ್ಪಷ್ಟ ದಾರಿ", "तुलना करने का स्पष्ट तरीका"],
    "Animate constellation": ["Animate constellation", "ನಕ್ಷತ್ರಮಂಡಲದ ಅನಿಮೇಶನ್", "तारामंडल एनीमेशन"],
    "Gathering the markers and drawing routes…": ["Gathering the markers and drawing routes…", "ಗುರುತುಗಳನ್ನು ಸೇರಿಸಿ ಮಾರ್ಗಗಳನ್ನು ಎಳೆಯಲಾಗುತ್ತಿದೆ…", "चिन्ह जुड़ रहे हैं और रास्ते बन रहे हैं…"],
    "Constellation assembled.": ["Constellation assembled.", "ನಕ್ಷತ್ರಮಂಡಲ ಸಿದ್ಧವಾಗಿದೆ.", "तारामंडल तैयार है।"],
    "Reduced motion is enabled; showing the final constellation.": ["Reduced motion is enabled; showing the final constellation.", "ಕಡಿಮೆ ಚಲನೆಯ ಆಯ್ಕೆ ಸಕ್ರಿಯವಾಗಿದೆ; ಅಂತಿಮ ನಕ್ಷತ್ರಮಂಡಲವನ್ನು ತೋರಿಸಲಾಗಿದೆ.", "कम गति चालू है; अंतिम तारामंडल दिखाया जा रहा है।"],
    "Your scholarship constellation.": ["Your scholarship constellation.", "ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಕ್ಷತ್ರಮಂಡಲ.", "आपका छात्रवृत्ति तारामंडल।"],
    "See each opportunity by fit, with the criteria that matched, failed or still need checking.": ["See each opportunity by fit, with the criteria that matched, failed or still need checking.", "ಹೊಂದಿದ, ಹೊಂದದ ಮತ್ತು ಇನ್ನೂ ಪರಿಶೀಲಿಸಬೇಕಾದ ಮಾನದಂಡಗಳೊಂದಿಗೆ ಅವಕಾಶಗಳನ್ನು ನೋಡಿ.", "मेल खाते, न खाते और जाँचने वाले मानदंडों सहित अवसर देखें।"],
    "See your constellation": ["See your constellation", "ನಿಮ್ಮ ನಕ್ಷತ್ರಮಂಡಲ ನೋಡಿ", "अपना तारामंडल देखें"],
    "Begin anywhere": ["Begin anywhere", "ಎಲ್ಲಿಂದಲಾದರೂ ಆರಂಭಿಸಿ", "कहीं से भी शुरू करें"],
    "Your next step can start with one good question.": ["Your next step can start with one good question.", "ಒಂದು ಸರಿಯಾದ ಪ್ರಶ್ನೆಯಿಂದ ಮುಂದಿನ ಹೆಜ್ಜೆ ಆರಂಭವಾಗಬಹುದು.", "एक सही सवाल से अगला कदम शुरू हो सकता है।"],
    "Build my student profile": ["Build my student profile", "ನನ್ನ ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ", "मेरी छात्र प्रोफ़ाइल बनाएँ"],
    "Your route, in three steps": ["Your route, in three steps", "ಮೂರು ಹಂತಗಳಲ್ಲಿ ನಿಮ್ಮ ಮಾರ್ಗ", "तीन चरणों में आपका रास्ता"],
    "Start with what makes you,": ["Start with what makes you,", "ನಿಮ್ಮಿಂದಲೇ", "अपनी जानकारी से"],
    "you.": ["you.", "ಆರಂಭಿಸಿ.", "शुरू करें।"],
    "Your answers stay in this browser. Matching is a guide, never an eligibility decision.": ["Your answers stay in this browser. Matching is a guide, never an eligibility decision.", "ನಿಮ್ಮ ಉತ್ತರಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ. ಹೊಂದಾಣಿಕೆ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ, ಅರ್ಹತೆಯ ನಿರ್ಧಾರವಲ್ಲ.", "आपके जवाब इसी ब्राउज़र में रहते हैं। मिलान केवल मार्गदर्शन है, पात्रता का निर्णय नहीं।"],
    "Start with a sample": ["Start with a sample", "ಮಾದರಿಯಿಂದ ಆರಂಭಿಸಿ", "नमूने से शुरू करें"],
    "Try a sample student": ["Try a sample student", "ಮಾದರಿ ವಿದ್ಯಾರ್ಥಿಯನ್ನು ಪ್ರಯತ್ನಿಸಿ", "नमूना छात्र आज़माएँ"],
    "Choose a sample student": ["Choose a sample student", "ಮಾದರಿ ವಿದ್ಯಾರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ", "नमूना छात्र चुनें"],
    "Your basics": ["Your basics", "ನಿಮ್ಮ ಮೂಲ ಮಾಹಿತಿ", "आपकी मूल जानकारी"],
    "Your studies": ["Your studies", "ನಿಮ್ಮ ಅಧ್ಯಯನ", "आपकी पढ़ाई"],
    "Income & access": ["Income & access", "ಆದಾಯ ಮತ್ತು ಪ್ರವೇಶ", "आय और पहुँच"],
    "Let’s find your place on the map.": ["Let’s find your place on the map.", "ನಕ್ಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಸ್ಥಾನವನ್ನು ಹುಡುಕೋಣ.", "नक्शे पर आपकी जगह खोजें।"],
    "First, a few details that help us narrow the sample listings.": ["First, a few details that help us narrow the sample listings.", "ಪಟ್ಟಿಗಳನ್ನು ಕಿರಿದಾಗಿಸಲು ಕೆಲವು ವಿವರಗಳನ್ನು ನೀಡಿ.", "सूची सीमित करने के लिए कुछ जानकारी दें।"],
    "State or union territory": ["State or union territory", "ರಾಜ್ಯ ಅಥವಾ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ", "राज्य या केंद्रशासित प्रदेश"],
    "Choose your state": ["Choose your state", "ನಿಮ್ಮ ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ", "अपना राज्य चुनें"],
    "Select your state": ["Select your state", "ನಿಮ್ಮ ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ", "अपना राज्य चुनें"],
    "Category": ["Category", "ವರ್ಗ", "श्रेणी"],
    "Choose category": ["Choose category", "ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ", "श्रेणी चुनें"],
    "General": ["General", "ಸಾಮಾನ್ಯ", "सामान्य"],
    "OBC": ["OBC", "OBC", "OBC"],
    "SC": ["SC", "SC", "SC"],
    "ST": ["ST", "ST", "ST"],
    "EWS": ["EWS", "EWS", "EWS"],
    "Minority": ["Minority", "ಅಲ್ಪಸಂಖ್ಯಾತ", "अल्पसंख्यक"],
    "Gender": ["Gender", "ಲಿಂಗ", "लिंग"],
    "Choose an option": ["Choose an option", "ಒಂದು ಆಯ್ಕೆಮಾಡಿ", "एक विकल्प चुनें"],
    "Female": ["Female", "ಮಹಿಳೆ", "महिला"],
    "Male": ["Male", "ಪುರುಷ", "पुरुष"],
    "Other": ["Other", "ಇತರೆ", "अन्य"],
    "Prefer not to say": ["Prefer not to say", "ಹೇಳದಿರಲು ಬಯಸುತ್ತೇನೆ", "बताना नहीं चाहते"],
    "Some schemes have gender-specific criteria. If you prefer, choose “Prefer not to say”.": ["Some schemes have gender-specific criteria. If you prefer, choose “Prefer not to say”.", "ಕೆಲವು ಯೋಜನೆಗಳಿಗೆ ಲಿಂಗ ಆಧಾರಿತ ಮಾನದಂಡಗಳಿವೆ. ಬಯಸಿದರೆ “ಹೇಳದಿರಲು ಬಯಸುತ್ತೇನೆ” ಆಯ್ಕೆಮಾಡಿ.", "कुछ योजनाओं में लिंग-आधारित मानदंड हैं। चाहें तो “बताना नहीं चाहते” चुनें।"],
    "What are you studying?": ["What are you studying?", "ನೀವು ಏನು ಓದುತ್ತಿದ್ದೀರಿ?", "आप क्या पढ़ रहे हैं?"],
    "Your current course and recent marks help us compare the information a listing provides.": ["Your current course and recent marks help us compare the information a listing provides.", "ನಿಮ್ಮ ಕೋರ್ಸ್ ಮತ್ತು ಅಂಕಗಳು ಪಟ್ಟಿಯ ಮಾಹಿತಿಯೊಂದಿಗೆ ಹೋಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.", "आपका कोर्स और अंक सूची की जानकारी से तुलना करने में मदद करते हैं।"],
    "Course level": ["Course level", "ಕೋರ್ಸ್ ಹಂತ", "पाठ्यक्रम स्तर"],
    "Choose course level": ["Choose course level", "ಕೋರ್ಸ್ ಹಂತ ಆಯ್ಕೆಮಾಡಿ", "पाठ्यक्रम स्तर चुनें"],
    "Class 11–12": ["Class 11–12", "11–12ನೇ ತರಗತಿ", "कक्षा 11–12"],
    "Diploma": ["Diploma", "ಡಿಪ್ಲೊಮಾ", "डिप्लोमा"],
    "UG": ["UG", "ಪದವಿ", "स्नातक"],
    "PG": ["PG", "ಸ್ನಾತಕೋತ್ತರ", "स्नातकोत्तर"],
    "PhD": ["PhD", "ಪಿಎಚ್‌ಡಿ", "पीएचडी"],
    "Stream": ["Stream", "ವಿಭಾಗ", "विषय-धारा"],
    "Choose your stream": ["Choose your stream", "ನಿಮ್ಮ ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ", "अपनी विषय-धारा चुनें"],
    "Science": ["Science", "ವಿಜ್ಞಾನ", "विज्ञान"],
    "Engineering": ["Engineering", "ಇಂಜಿನಿಯರಿಂಗ್", "इंजीनियरिंग"],
    "Arts": ["Arts", "ಕಲೆ", "कला"],
    "Commerce": ["Commerce", "ವಾಣಿಜ್ಯ", "वाणिज्य"],
    "Medical": ["Medical", "ವೈದ್ಯಕೀಯ", "चिकित्सा"],
    "Law": ["Law", "ಕಾನೂನು", "कानून"],
    "Last examination percentage": ["Last examination percentage", "ಕೊನೆಯ ಪರೀಕ್ಷೆಯ ಶೇಕಡಾವಾರು", "पिछली परीक्षा का प्रतिशत"],
    "Enter a value between 0 and 100.": ["Enter a value between 0 and 100.", "0 ಮತ್ತು 100ರ ನಡುವಿನ ಮೌಲ್ಯ ನಮೂದಿಸಿ.", "0 से 100 के बीच मान दर्ज करें।"],
    "One last step: your circumstances.": ["One last step: your circumstances.", "ಕೊನೆಯ ಹಂತ: ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ.", "आख़िरी चरण: आपकी परिस्थिति।"],
    "Income is only one possible criterion. Choose “Not sure” if you would rather not enter a value.": ["Income is only one possible criterion. Choose “Not sure” if you would rather not enter a value.", "ಆದಾಯ ಒಂದು ಮಾನದಂಡ ಮಾತ್ರ. ನಮೂದಿಸಲು ಬಯಸದಿದ್ದರೆ “ಖಚಿತವಿಲ್ಲ” ಆಯ್ಕೆಮಾಡಿ.", "आय केवल एक मानदंड है। राशि न देना चाहें तो “पक्का नहीं” चुनें।"],
    "Annual family income": ["Annual family income", "ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ", "वार्षिक पारिवारिक आय"],
    "Enter an estimate": ["Enter an estimate", "ಅಂದಾಜು ನಮೂದಿಸಿ", "अनुमान दर्ज करें"],
    "Not sure / prefer not to say": ["Not sure / prefer not to say", "ಖಚಿತವಿಲ್ಲ / ಹೇಳದಿರಲು ಬಯಸುತ್ತೇನೆ", "पक्का नहीं / बताना नहीं चाहते"],
    "Choose an estimate": ["Choose an estimate", "ಅಂದಾಜು ಆಯ್ಕೆಮಾಡಿ", "अनुमान चुनें"],
    "Or enter an exact amount": ["Or enter an exact amount", "ಅಥವಾ ನಿಖರ ಮೊತ್ತ ನಮೂದಿಸಿ", "या सटीक राशि दर्ज करें"],
    "(including above ₹20 lakh)": ["(including above ₹20 lakh)", "(₹20 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೂ)", "(₹20 लाख से अधिक भी)"],
    "Type amount in rupees": ["Type amount in rupees", "ರೂಪಾಯಿಗಳಲ್ಲಿ ಮೊತ್ತ ನಮೂದಿಸಿ", "रुपये में राशि लिखें"],
    "The slider ends at ₹20 lakh. You can type a larger amount manually; it will not be rounded down.": ["The slider ends at ₹20 lakh. You can type a larger amount manually; it will not be rounded down.", "ಸ್ಲೈಡರ್ ₹20 ಲಕ್ಷದಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ. ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತವನ್ನು ನಿಖರವಾಗಿ ನಮೂದಿಸಬಹುದು.", "स्लाइडर ₹20 लाख तक है। इससे अधिक राशि सटीक रूप से लिखें।"],
    "Above slider range — the exact amount is kept.": ["Above slider range — the exact amount is kept.", "ಸ್ಲೈಡರ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು — ನಿಖರ ಮೊತ್ತ ಉಳಿಸಲಾಗಿದೆ.", "स्लाइडर सीमा से अधिक — सटीक राशि रखी गई है।"],
    "Do you have a disability?": ["Do you have a disability?", "ನಿಮಗೆ ಅಂಗವೈಕಲ್ಯವಿದೆಯೇ?", "क्या आपको दिव्यांगता है?"],
    "Yes": ["Yes", "ಹೌದು", "हाँ"],
    "No": ["No", "ಇಲ್ಲ", "नहीं"],
    "← Back": ["← Back", "← ಹಿಂದಕ್ಕೆ", "← पीछे"],
    "Your profile is saved on this device only.": ["Your profile is saved on this device only.", "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಈ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.", "आपकी प्रोफ़ाइल इसी डिवाइस पर सहेजी जाती है।"],
    "Continue": ["Continue", "ಮುಂದುವರಿಸಿ", "आगे बढ़ें"],
    "Show my routes": ["Show my routes", "ನನ್ನ ಮಾರ್ಗಗಳನ್ನು ತೋರಿಸಿ", "मेरे अवसर दिखाएँ"],
    "A NOTE ON MATCHING": ["A NOTE ON MATCHING", "ಹೊಂದಾಣಿಕೆ ಕುರಿತು", "मिलान के बारे में"],
    "A route, not a verdict.": ["A route, not a verdict.", "ಮಾರ್ಗದರ್ಶನ, ಅಂತಿಮ ತೀರ್ಪಲ್ಲ.", "रास्ता, अंतिम निर्णय नहीं।"],
    "Unknown criteria stay unknown. A real sample listing can never be marked “Eligible”.": ["Unknown criteria stay unknown. A real sample listing can never be marked “Eligible”.", "ತಿಳಿಯದ ಮಾನದಂಡಗಳು ತಿಳಿಯದಂತೆಯೇ ಇರುತ್ತವೆ. ನೈಜ ಪಟ್ಟಿಗೆ “ಅರ್ಹ” ಎಂದು ಗುರುತು ಹಾಕುವುದಿಲ್ಲ.", "अज्ञात मानदंड अज्ञात ही रहते हैं। वास्तविक सूची को “पात्र” नहीं दिखाया जाता।"],
    "Private by design": ["Private by design", "ಗೌಪ್ಯತೆಯೊಂದಿಗೆ ವಿನ್ಯಾಸ", "गोपनीयता के लिए बनाया गया"],
    "Your answers live in local browser storage. Nothing is sent to a server.": ["Your answers live in local browser storage. Nothing is sent to a server.", "ನಿಮ್ಮ ಉತ್ತರಗಳು ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ. ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.", "आपके जवाब ब्राउज़र में रहते हैं। सर्वर पर कुछ नहीं भेजा जाता।"],
    "Useful reminder": ["Useful reminder", "ಉಪಯುಕ್ತ ನೆನಪಿನ ಸೂಚನೆ", "ज़रूरी याद"],
    "Confirm current rules, documents and dates with the official scheme portal.": ["Confirm current rules, documents and dates with the official scheme portal.", "ಪ್ರಸ್ತುತ ನಿಯಮ, ದಾಖಲೆ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢಪಡಿಸಿ.", "वर्तमान नियम, दस्तावेज़ और तारीख़ आधिकारिक पोर्टल से पक्का करें।"],
    "Your route map": ["Your route map", "ನಿಮ್ಮ ಮಾರ್ಗ ನಕ್ಷೆ", "आपके अवसरों का नक्शा"],
    "Places to explore next.": ["Places to explore next.", "ಮುಂದೆ ಅನ್ವೇಷಿಸಬಹುದಾದ ಅವಕಾಶಗಳು.", "आगे खोजने योग्य अवसर।"],
    "Edit profile": ["Edit profile", "ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ", "प्रोफ़ाइल संपादित करें"],
    "Results are sorted by known matching information. A listing is not an approval or guarantee.": ["Results are sorted by known matching information. A listing is not an approval or guarantee.", "ತಿಳಿದಿರುವ ಹೊಂದಾಣಿಕೆ ಮಾಹಿತಿಯಂತೆ ಫಲಿತಾಂಶಗಳನ್ನು ವಿಂಗಡಿಸಲಾಗಿದೆ. ಇದು ಅನುಮೋದನೆ ಅಥವಾ ಖಾತರಿಯಲ್ಲ.", "परिणाम ज्ञात मिलान के अनुसार हैं। यह स्वीकृति या गारंटी नहीं है।"],
    "Strong match": ["Strong match", "ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ", "अच्छा मेल"],
    "Partial match": ["Partial match", "ಭಾಗಶಃ ಹೊಂದಾಣಿಕೆ", "आंशिक मेल"],
    "Not a match": ["Not a match", "ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ", "मेल नहीं"],
    "STRONG MATCH": ["STRONG MATCH", "ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ", "अच्छा मेल"],
    "PARTIAL MATCH": ["PARTIAL MATCH", "ಭಾಗಶಃ ಹೊಂದಾಣಿಕೆ", "आंशिक मेल"],
    "NOT A MATCH": ["NOT A MATCH", "ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ", "मेल नहीं"],
    "You": ["You", "ನೀವು", "आप"],
    "The represented criteria match your profile. Confirm full rules at the official source.": ["The represented criteria match your profile. Confirm full rules at the official source.", "ತೋರಿಸಿರುವ ಮಾನದಂಡಗಳು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುತ್ತವೆ. ಸಂಪೂರ್ಣ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "दिखाए गए मानदंड आपकी प्रोफ़ाइल से मेल खाते हैं। पूरे नियम आधिकारिक स्रोत पर देखें।"],
    "Some criteria are unknown or unverified.": ["Some criteria are unknown or unverified.", "ಕೆಲವು ಮಾನದಂಡಗಳು ತಿಳಿದಿಲ್ಲ ಅಥವಾ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ.", "कुछ मानदंड अज्ञात या अपुष्ट हैं।"],
    "At least one known criterion does not match your profile.": ["At least one known criterion does not match your profile.", "ಕನಿಷ್ಠ ಒಂದು ತಿಳಿದಿರುವ ಮಾನದಂಡ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದುವುದಿಲ್ಲ.", "कम-से-कम एक ज्ञात मानदंड आपकी प्रोफ़ाइल से मेल नहीं खाता।"],
    "No listings in this group.": ["No listings in this group.", "ಈ ಗುಂಪಿನಲ್ಲಿ ಪಟ್ಟಿಗಳಿಲ್ಲ.", "इस समूह में कोई सूची नहीं।"],
    "matched": ["matched", "ಹೊಂದಿದೆ", "मेल खाता है"],
    "unknown": ["unknown", "ತಿಳಿದಿಲ್ಲ", "अज्ञात"],
    "not matched": ["not matched", "ಹೊಂದಿಲ್ಲ", "मेल नहीं खाता"],
    "Unverified": ["Unverified", "ಪರಿಶೀಲಿಸಿಲ್ಲ", "अपुष्ट"],
    "Verified": ["Verified", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ", "सत्यापित"],
    "Reading your route across the listed schemes…": ["Reading your route across the listed schemes…", "ಪಟ್ಟಿ ಮಾಡಿದ ಯೋಜನೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಮಾರ್ಗವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…", "सूचीबद्ध योजनाओं में आपका रास्ता देखा जा रहा है…"],
    "Checked": ["Checked", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ", "जाँचे गए"],
    "schemes": ["schemes", "ಯೋಜನೆಗಳು", "योजनाएँ"],
    "criteria": ["criteria", "ಮಾನದಂಡಗಳು", "मानदंड"],
    "strong": ["strong", "ಉತ್ತಮ", "अच्छे"],
    "partial": ["partial", "ಭಾಗಶಃ", "आंशिक"],
    "not a match": ["not a match", "ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ", "मेल नहीं"],
    "The opportunity index": ["The opportunity index", "ಅವಕಾಶಗಳ ಸೂಚಿ", "अवसर सूची"],
    "Every route starts": ["Every route starts", "ಪ್ರತಿ ಮಾರ್ಗವೂ", "हर रास्ता"],
    "somewhere.": ["somewhere.", "ಎಲ್ಲೋ ಆರಂಭವಾಗುತ್ತದೆ.", "कहीं से शुरू होता है।"],
    "Look through the sample records, narrow the map and save places you want to revisit.": ["Look through the sample records, narrow the map and save places you want to revisit.", "ಮಾದರಿ ಪಟ್ಟಿಗಳನ್ನು ನೋಡಿ, ಆಯ್ಕೆಗಳನ್ನು ಕಿರಿದಾಗಿಸಿ, ಮತ್ತೆ ನೋಡಲು ಉಳಿಸಿ.", "नमूना सूची देखें, विकल्प छाँटें और बाद के लिए सहेजें।"],
    "Refine your map": ["Refine your map", "ನಕ್ಷೆಯನ್ನು ಸೀಮಿತಗೊಳಿಸಿ", "अपना नक्शा छाँटें"],
    "Find a route": ["Find a route", "ಮಾರ್ಗ ಹುಡುಕಿ", "अवसर खोजें"],
    "Filters work together.": ["Filters work together.", "ಫಿಲ್ಟರ್‌ಗಳು ಒಟ್ಟಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.", "फ़िल्टर साथ काम करते हैं।"],
    "Reset": ["Reset", "ಮರುಹೊಂದಿಸಿ", "रीसेट"],
    "Search the index": ["Search the index", "ಸೂಚಿಯಲ್ಲಿ ಹುಡುಕಿ", "सूची में खोजें"],
    "Name, provider, stream…": ["Name, provider, stream…", "ಹೆಸರು, ಒದಗಿಸುವವರು, ವಿಭಾಗ…", "नाम, प्रदाता, विषय-धारा…"],
    "State": ["State", "ರಾಜ್ಯ", "राज्य"],
    "All states": ["All states", "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು", "सभी राज्य"],
    "Provider": ["Provider", "ಒದಗಿಸುವವರು", "प्रदाता"],
    "All providers": ["All providers", "ಎಲ್ಲಾ ಒದಗಿಸುವವರು", "सभी प्रदाता"],
    "All levels": ["All levels", "ಎಲ್ಲಾ ಹಂತಗಳು", "सभी स्तर"],
    "All categories": ["All categories", "ಎಲ್ಲಾ ವರ್ಗಗಳು", "सभी श्रेणियाँ"],
    "All genders": ["All genders", "ಎಲ್ಲಾ ಲಿಂಗಗಳು", "सभी लिंग"],
    "No listings found": ["No listings found", "ಪಟ್ಟಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ", "कोई सूची नहीं मिली"],
    "Try changing a filter or clearing your search.": ["Try changing a filter or clearing your search.", "ಫಿಲ್ಟರ್ ಬದಲಿಸಿ ಅಥವಾ ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ.", "फ़िल्टर बदलें या खोज साफ़ करें।"],
    "Your field notes": ["Your field notes", "ನಿಮ್ಮ ಟಿಪ್ಪಣಿಗಳು", "आपके नोट्स"],
    "Keep the routes": ["Keep the routes", "ಮಾರ್ಗಗಳನ್ನು ಉಳಿಸಿ", "अवसर सहेजें"],
    "worth a second look.": ["worth a second look.", "ಮತ್ತೆ ಪರಿಶೀಲಿಸಲು.", "दोबारा देखने के लिए।"],
    "Your shortlist is stored in this browser, ready when you return.": ["Your shortlist is stored in this browser, ready when you return.", "ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.", "आपकी चुनी सूची इसी ब्राउज़र में सहेजी जाती है।"],
    "Your shortlist is ready when you are": ["Your shortlist is ready when you are", "ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಸಿದ್ಧವಾಗಿವೆ", "आपकी चुनी सूची तैयार है"],
    "Save a listing while browsing to keep it here.": ["Save a listing while browsing to keep it here.", "ಪಟ್ಟಿ ನೋಡುತ್ತಿರುವಾಗ ಅವಕಾಶವನ್ನು ಉಳಿಸಿ.", "सूची देखते समय अवसर सहेजें।"],
    "Browse scholarships": ["Browse scholarships", "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನೋಡಿ", "छात्रवृत्तियाँ देखें"],
    "Local data desk · project demo": ["Local data desk · project demo", "ಸ್ಥಳೀಯ ಡೇಟಾ ವಿಭಾಗ · ಪ್ರಾಜೆಕ್ಟ್ ಡೆಮೊ", "स्थानीय डेटा डेस्क · प्रोजेक्ट डेमो"],
    "Keep the index": ["Keep the index", "ಸೂಚಿಯನ್ನು", "सूची को"],
    "in good order.": ["in good order.", "ಕ್ರಮಬದ್ಧವಾಗಿಡಿ.", "व्यवस्थित रखें।"],
    "Manage sample listings in this browser. Changes do not reach any shared service.": ["Manage sample listings in this browser. Changes do not reach any shared service.", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿನ ಮಾದರಿ ಪಟ್ಟಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ. ಬದಲಾವಣೆಗಳು ಹಂಚಿಕೆಯ ಸೇವೆಗೆ ಹೋಗುವುದಿಲ್ಲ.", "इस ब्राउज़र में नमूना सूची प्रबंधित करें। बदलाव साझा सेवा तक नहीं जाते।"],
    "Demo administrator access": ["Demo administrator access", "ಡೆಮೊ ನಿರ್ವಾಹಕ ಪ್ರವೇಶ", "डेमो व्यवस्थापक प्रवेश"],
    "Enter the classroom demo PIN to open local data tools.": ["Enter the classroom demo PIN to open local data tools.", "ಸ್ಥಳೀಯ ಡೇಟಾ ಸಾಧನಗಳನ್ನು ತೆರೆಯಲು ತರಗತಿಯ ಡೆಮೊ PIN ನಮೂದಿಸಿ.", "स्थानीय डेटा टूल खोलने के लिए कक्षा का डेमो PIN दर्ज करें।"],
    "Demo PIN": ["Demo PIN", "ಡೆಮೊ PIN", "डेमो PIN"],
    "Demo PIN: 1234": ["Demo PIN: 1234", "ಡೆಮೊ PIN: 1234", "डेमो PIN: 1234"],
    "Open dashboard": ["Open dashboard", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ", "डैशबोर्ड खोलें"],
    "Not real security:": ["Not real security:", "ಇದು ನೈಜ ಭದ್ರತೆಯಲ್ಲ:", "यह वास्तविक सुरक्षा नहीं है:"],
    "this PIN is only for a college demonstration. It is visible in the project source and does not protect data.": ["this PIN is only for a college demonstration. It is visible in the project source and does not protect data.", "ಈ PIN ಕಾಲೇಜು ಪ್ರದರ್ಶನಕ್ಕೆ ಮಾತ್ರ. ಇದು ಮೂಲ ಕೋಡ್‌ನಲ್ಲಿ ಗೋಚರಿಸುತ್ತದೆ ಮತ್ತು ಡೇಟಾವನ್ನು ರಕ್ಷಿಸುವುದಿಲ್ಲ.", "यह PIN केवल कॉलेज प्रदर्शन के लिए है। यह स्रोत कोड में दिखता है और डेटा सुरक्षित नहीं करता।"],
    "DATA DESK / LOCAL ONLY": ["DATA DESK / LOCAL ONLY", "ಡೇಟಾ ವಿಭಾಗ / ಸ್ಥಳೀಯ ಮಾತ್ರ", "डेटा डेस्क / केवल स्थानीय"],
    "Opportunity records": ["Opportunity records", "ಅವಕಾಶಗಳ ದಾಖಲೆಗಳು", "अवसर रिकॉर्ड"],
    "Changes apply to this browser only.": ["Changes apply to this browser only.", "ಬದಲಾವಣೆಗಳು ಈ ಬ್ರೌಸರ್‌ಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತವೆ.", "बदलाव केवल इसी ब्राउज़र पर लागू होते हैं।"],
    "Add scholarship": ["Add scholarship", "ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೇರಿಸಿ", "छात्रवृत्ति जोड़ें"],
    "Export JSON": ["Export JSON", "JSON ರಫ್ತು", "JSON निर्यात"],
    "Reset defaults": ["Reset defaults", "ಡೀಫಾಲ್ಟ್ ಮರುಹೊಂದಿಸಿ", "डिफ़ॉल्ट रीसेट"],
    "Lock dashboard": ["Lock dashboard", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಲಾಕ್ ಮಾಡಿ", "डैशबोर्ड लॉक करें"],
    "Import JSON": ["Import JSON", "JSON ಆಮದು", "JSON आयात"],
    "Unknown facts should be left blank.": ["Unknown facts should be left blank.", "ತಿಳಿಯದ ಮಾಹಿತಿಯನ್ನು ಖಾಲಿ ಬಿಡಿ.", "अज्ञात जानकारी खाली छोड़ें।"],
    "Name": ["Name", "ಹೆಸರು", "नाम"],
    "Categories": ["Categories", "ವರ್ಗಗಳು", "श्रेणियाँ"],
    "Gender requirement": ["Gender requirement", "ಲಿಂಗದ ಅವಶ್ಯಕತೆ", "लिंग आवश्यकता"],
    "Course levels": ["Course levels", "ಕೋರ್ಸ್ ಹಂತಗಳು", "पाठ्यक्रम स्तर"],
    "Streams": ["Streams", "ವಿಭಾಗಗಳು", "विषय-धाराएँ"],
    "Maximum family income (₹)": ["Maximum family income (₹)", "ಗರಿಷ್ಠ ಕುಟುಂಬ ಆದಾಯ (₹)", "अधिकतम पारिवारिक आय (₹)"],
    "Minimum percentage": ["Minimum percentage", "ಕನಿಷ್ಠ ಶೇಕಡಾವಾರು", "न्यूनतम प्रतिशत"],
    "Disability-only requirement": ["Disability-only requirement", "ಅಂಗವೈಕಲ್ಯ ಮಾನದಂಡ", "दिव्यांगता संबंधी आवश्यकता"],
    "Unknown": ["Unknown", "ತಿಳಿದಿಲ್ಲ", "अज्ञात"],
    "Award amount": ["Award amount", "ಪ್ರಶಸ್ತಿ ಮೊತ್ತ", "पुरस्कार राशि"],
    "Amount value in rupees": ["Amount value in rupees", "ರೂಪಾಯಿಗಳಲ್ಲಿ ಮೊತ್ತ", "रुपये में राशि"],
    "Deadline": ["Deadline", "ಕೊನೆಯ ದಿನಾಂಕ", "अंतिम तिथि"],
    "Deadline date": ["Deadline date", "ಕೊನೆಯ ದಿನಾಂಕ", "अंतिम तिथि"],
    "Required documents": ["Required documents", "ಅಗತ್ಯ ದಾಖಲೆಗಳು", "ज़रूरी दस्तावेज़"],
    "Official website URL": ["Official website URL", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ URL", "आधिकारिक वेबसाइट URL"],
    "Official notice/source URL": ["Official notice/source URL", "ಅಧಿಕೃತ ಸೂಚನೆ/ಮೂಲ URL", "आधिकारिक सूचना/स्रोत URL"],
    "Additional eligibility notes": ["Additional eligibility notes", "ಹೆಚ್ಚುವರಿ ಅರ್ಹತಾ ಟಿಪ್ಪಣಿಗಳು", "अतिरिक्त पात्रता नोट"],
    "Description": ["Description", "ವಿವರಣೆ", "विवरण"],
    "New and edited real listings are always stored as unverified. Unknown criteria are not treated as matches.": ["New and edited real listings are always stored as unverified. Unknown criteria are not treated as matches.", "ಹೊಸ ಮತ್ತು ಸಂಪಾದಿಸಿದ ಪಟ್ಟಿಗಳನ್ನು ಪರಿಶೀಲಿಸದವು ಎಂದು ಉಳಿಸಲಾಗುತ್ತದೆ. ತಿಳಿಯದ ಮಾನದಂಡಗಳನ್ನು ಹೊಂದಾಣಿಕೆಯೆಂದು ಪರಿಗಣಿಸುವುದಿಲ್ಲ.", "नई और संपादित सूचियाँ अपुष्ट रहती हैं। अज्ञात मानदंडों को मेल नहीं माना जाता।"],
    "Save record": ["Save record", "ದಾಖಲೆ ಉಳಿಸಿ", "रिकॉर्ड सहेजें"],
    "Cancel": ["Cancel", "ರದ್ದುಮಾಡಿ", "रद्द करें"],
    "Scope": ["Scope", "ವ್ಯಾಪ್ತಿ", "दायरा"],
    "Verification": ["Verification", "ಪರಿಶೀಲನೆ", "सत्यापन"],
    "Actions": ["Actions", "ಕ್ರಿಯೆಗಳು", "कार्रवाई"],
    "Edit": ["Edit", "ಸಂಪಾದಿಸಿ", "संपादित करें"],
    "Delete": ["Delete", "ಅಳಿಸಿ", "हटाएँ"],
    "Eligibility breakdown": ["Eligibility breakdown", "ಅರ್ಹತಾ ವಿವರಗಳು", "पात्रता का विवरण"],
    "Also required": ["Also required", "ಹೆಚ್ಚುವರಿಯಾಗಿ ಅಗತ್ಯ", "यह भी आवश्यक"],
    "Application readiness": ["Application readiness", "ಅರ್ಜಿ ಸಿದ್ಧತೆ", "आवेदन की तैयारी"],
    "Track the items you have prepared. Required documents vary by scheme.": ["Track the items you have prepared. Required documents vary by scheme.", "ಸಿದ್ಧಪಡಿಸಿದ ದಾಖಲೆಗಳನ್ನು ಗುರುತಿಸಿ. ಅಗತ್ಯ ದಾಖಲೆಗಳು ಯೋಜನೆಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ.", "तैयार दस्तावेज़ चिह्नित करें। ज़रूरी दस्तावेज़ योजना के अनुसार बदलते हैं।"],
    "Opportunity details": ["Opportunity details", "ಅವಕಾಶದ ವಿವರಗಳು", "अवसर का विवरण"],
    "Application deadline": ["Application deadline", "ಅರ್ಜಿ ಕೊನೆಯ ದಿನಾಂಕ", "आवेदन की अंतिम तिथि"],
    "Deadline: see official notice": ["Deadline: see official notice", "ಕೊನೆಯ ದಿನಾಂಕ: ಅಧಿಕೃತ ಸೂಚನೆ ನೋಡಿ", "अंतिम तिथि: आधिकारिक सूचना देखें"],
    "Closed": ["Closed", "ಮುಚ್ಚಲಾಗಿದೆ", "बंद"],
    "Open official notice ↗": ["Open official notice ↗", "ಅಧಿಕೃತ ಸೂಚನೆ ತೆರೆಯಿರಿ ↗", "आधिकारिक सूचना खोलें ↗"],
    "Open official scheme page ↗": ["Open official scheme page ↗", "ಅಧಿಕೃತ ಯೋಜನೆ ಪುಟ ತೆರೆಯಿರಿ ↗", "आधिकारिक योजना पृष्ठ खोलें ↗"],
    "Official scheme homepage ↗": ["Official scheme homepage ↗", "ಅಧಿಕೃತ ಯೋಜನೆ ಮುಖಪುಟ ↗", "आधिकारिक योजना होमपेज ↗"],
    "No official link is available.": ["No official link is available.", "ಅಧಿಕೃತ ಲಿಂಕ್ ಲಭ್ಯವಿಲ್ಲ.", "आधिकारिक लिंक उपलब्ध नहीं है।"],
    "Print / Save as PDF": ["Print / Save as PDF", "ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ", "प्रिंट / PDF के रूप में सहेजें"],
    "This prototype does not submit applications.": ["This prototype does not submit applications.", "ಈ ಪ್ರೋಟೋಟೈಪ್ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸುವುದಿಲ್ಲ.", "यह प्रोटोटाइप आवेदन जमा नहीं करता।"],
    "Student profile": ["Student profile", "ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್", "छात्र प्रोफ़ाइल"],
    "Not provided": ["Not provided", "ನಮೂದಿಸಿಲ್ಲ", "नहीं दिया गया"],
    "Listing not found": ["Listing not found", "ಪಟ್ಟಿ ಕಂಡುಬಂದಿಲ್ಲ", "सूची नहीं मिली"],
    "This listing may have been removed or the link may be incorrect.": ["This listing may have been removed or the link may be incorrect.", "ಪಟ್ಟಿ ತೆಗೆದುಹಾಕಿರಬಹುದು ಅಥವಾ ಲಿಂಕ್ ತಪ್ಪಾಗಿರಬಹುದು.", "यह सूची हटाई गई हो सकती है या लिंक गलत हो सकता है।"],
    "← Back to browse": ["← Back to browse", "← ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ", "← सूची पर लौटें"],
    "Family income": ["Family income", "ಕುಟುಂಬ ಆದಾಯ", "पारिवारिक आय"],
    "Academic percentage": ["Academic percentage", "ಶೈಕ್ಷಣಿಕ ಶೇಕಡಾವಾರು", "शैक्षणिक प्रतिशत"],
    "Disability requirement": ["Disability requirement", "ಅಂಗವೈಕಲ್ಯ ಅವಶ್ಯಕತೆ", "दिव्यांगता आवश्यकता"],
    "Source verification": ["Source verification", "ಮೂಲ ಪರಿಶೀಲನೆ", "स्रोत सत्यापन"],
    "Criterion matches": ["Criterion matches", "ಮಾನದಂಡ ಹೊಂದುತ್ತದೆ", "मानदंड मेल खाता है"],
    "Criterion does not match": ["Criterion does not match", "ಮಾನದಂಡ ಹೊಂದುವುದಿಲ್ಲ", "मानदंड मेल नहीं खाता"],
    "Criterion needs checking": ["Criterion needs checking", "ಮಾನದಂಡ ಪರಿಶೀಲಿಸಬೇಕು", "मानदंड जाँचना है"],
    "You: ": ["You: ", "ನೀವು: ", "आप: "],
    "Required: ": ["Required: ", "ಅಗತ್ಯ: ", "ज़रूरी: "],
    "Verified ": ["Verified ", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ ", "सत्यापित "],
    "Saved to your routes": ["Saved to your routes", "ನಿಮ್ಮ ಮಾರ್ಗಗಳಿಗೆ ಉಳಿಸಲಾಗಿದೆ", "आपके अवसरों में सहेजा"],
    "Removed from your routes": ["Removed from your routes", "ನಿಮ್ಮ ಮಾರ್ಗಗಳಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ", "आपके अवसरों से हटाया"],
    "Save undone": ["Save undone", "ಉಳಿಸುವಿಕೆ ರದ್ದಾಗಿದೆ", "सहेजना वापस लिया"],
    "Undo": ["Undo", "ರದ್ದು", "वापस लें"],
    "Save": ["Save", "ಉಳಿಸಿ", "सहेजें"],
    "Saved": ["Saved", "ಉಳಿಸಲಾಗಿದೆ", "सहेजा"],
    "Open listing ↗": ["Open listing ↗", "ಪಟ್ಟಿ ತೆರೆಯಿರಿ ↗", "सूची खोलें ↗"],
    "Award ": ["Award ", "ಪ್ರಶಸ್ತಿ ", "पुरस्कार "],
    "Deadline ": ["Deadline ", "ಕೊನೆಯ ದಿನಾಂಕ ", "अंतिम तिथि "],
    "Unknown — check the official portal": ["Unknown — check the official portal", "ತಿಳಿದಿಲ್ಲ — ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ನೋಡಿ", "अज्ञात — आधिकारिक पोर्टल देखें"],
    "Unknown — check the official source": ["Unknown — check the official source", "ತಿಳಿದಿಲ್ಲ — ಅಧಿಕೃತ ಮೂಲ ನೋಡಿ", "अज्ञात — आधिकारिक स्रोत देखें"],
    "Source unknown": ["Source unknown", "ಮೂಲ ತಿಳಿದಿಲ್ಲ", "स्रोत अज्ञात"],
    "Confirm full rules at the official source.": ["Confirm full rules at the official source.", "ಸಂಪೂರ್ಣ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ದೃಢಪಡಿಸಿ.", "पूरे नियम आधिकारिक स्रोत पर देखें।"],
    "For example, 78": ["For example, 78", "ಉದಾಹರಣೆಗೆ, 78", "उदाहरण के लिए, 78"],
    "All India or a state": ["All India or a state", "ಅಖಿಲ ಭಾರತ ಅಥವಾ ರಾಜ್ಯ", "अखिल भारतीय या राज्य"],
    "OBC, SC, ST": ["OBC, SC, ST", "OBC, SC, ST", "OBC, SC, ST"],
    "Any, Female, Male": ["Any, Female, Male", "ಯಾವುದೇ, ಮಹಿಳೆ, ಪುರುಷ", "कोई भी, महिला, पुरुष"],
    "UG, PG": ["UG, PG", "ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ", "स्नातक, स्नातकोत्तर"],
    "Science, Engineering": ["Science, Engineering", "ವಿಜ್ಞಾನ, ಇಂಜಿನಿಯರಿಂಗ್", "विज्ञान, इंजीनियरिंग"],
    "(comma separated; blank = unknown)": ["(comma separated; blank = unknown)", "(ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ; ಖಾಲಿ = ತಿಳಿದಿಲ್ಲ)", "(अल्पविराम से अलग करें; खाली = अज्ञात)"],
    "(leave blank if unknown)": ["(leave blank if unknown)", "(ತಿಳಿದಿಲ್ಲದಿದ್ದರೆ ಖಾಲಿ ಬಿಡಿ)", "(अज्ञात हो तो खाली छोड़ें)"],
    "(comma separated)": ["(comma separated)", "(ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ)", "(अल्पविराम से अलग करें)"],
    "(one per line)": ["(one per line)", "(ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)", "(हर पंक्ति में एक)"],
    "(HTTP or HTTPS only)": ["(HTTP or HTTPS only)", "(HTTP ಅಥವಾ HTTPS ಮಾತ್ರ)", "(केवल HTTP या HTTPS)"],
    "Any gender": ["Any gender", "ಯಾವುದೇ ಲಿಂಗ", "कोई भी लिंग"],
    "No state restriction": ["No state restriction", "ರಾಜ್ಯ ನಿರ್ಬಂಧವಿಲ್ಲ", "राज्य प्रतिबंध नहीं"],
    "No category restriction": ["No category restriction", "ವರ್ಗ ನಿರ್ಬಂಧವಿಲ್ಲ", "श्रेणी प्रतिबंध नहीं"],
    "Not specified": ["Not specified", "ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ", "निर्दिष्ट नहीं"],
    "No minimum specified": ["No minimum specified", "ಕನಿಷ್ಠ ಅಂಕ ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ", "न्यूनतम अंक निर्दिष्ट नहीं"],
    "No disability restriction": ["No disability restriction", "ಅಂಗವೈಕಲ್ಯ ನಿರ್ಬಂಧವಿಲ್ಲ", "दिव्यांगता प्रतिबंध नहीं"],
    "Current official notice": ["Current official notice", "ಪ್ರಸ್ತುತ ಅಧಿಕೃತ ಸೂಚನೆ", "वर्तमान आधिकारिक सूचना"],
    "Not verified": ["Not verified", "ಪರಿಶೀಲಿಸಿಲ್ಲ", "सत्यापित नहीं"],
    "Official source: ": ["Official source: ", "ಅಧಿಕೃತ ಮೂಲ: ", "आधिकारिक स्रोत: "],
    "Printed ": ["Printed ", "ಮುದ್ರಿಸಿದ ದಿನಾಂಕ ", "प्रिंट किया "],
    "Priya · Karnataka": ["Priya · Karnataka", "Priya · ಕರ್ನಾಟಕ", "Priya · कर्नाटक"],
    "Arjun · Karnataka": ["Arjun · Karnataka", "Arjun · ಕರ್ನಾಟಕ", "Arjun · कर्नाटक"],
    "Meera · Maharashtra": ["Meera · Maharashtra", "Meera · ಮಹಾರಾಷ್ಟ್ರ", "Meera · महाराष्ट्र"],
    "Andhra Pradesh": ["Andhra Pradesh", "ಆಂಧ್ರ ಪ್ರದೇಶ", "आंध्र प्रदेश"],
    "Arunachal Pradesh": ["Arunachal Pradesh", "ಅರುಣಾಚಲ ಪ್ರದೇಶ", "अरुणाचल प्रदेश"],
    "Assam": ["Assam", "ಅಸ್ಸಾಂ", "असम"],
    "Bihar": ["Bihar", "ಬಿಹಾರ", "बिहार"],
    "Chhattisgarh": ["Chhattisgarh", "ಛತ್ತೀಸ್‌ಗಢ", "छत्तीसगढ़"],
    "Goa": ["Goa", "ಗೋವಾ", "गोवा"],
    "Gujarat": ["Gujarat", "ಗುಜರಾತ್", "गुजरात"],
    "Haryana": ["Haryana", "ಹರಿಯಾಣ", "हरियाणा"],
    "Himachal Pradesh": ["Himachal Pradesh", "ಹಿಮಾಚಲ ಪ್ರದೇಶ", "हिमाचल प्रदेश"],
    "Jharkhand": ["Jharkhand", "ಜಾರ್ಖಂಡ್", "झारखंड"],
    "Karnataka": ["Karnataka", "ಕರ್ನಾಟಕ", "कर्नाटक"],
    "Kerala": ["Kerala", "ಕೇರಳ", "केरल"],
    "Madhya Pradesh": ["Madhya Pradesh", "ಮಧ್ಯ ಪ್ರದೇಶ", "मध्य प्रदेश"],
    "Maharashtra": ["Maharashtra", "ಮಹಾರಾಷ್ಟ್ರ", "महाराष्ट्र"],
    "Manipur": ["Manipur", "ಮಣಿಪುರ", "मणिपुर"],
    "Meghalaya": ["Meghalaya", "ಮೇಘಾಲಯ", "मेघालय"],
    "Mizoram": ["Mizoram", "ಮಿಜೋರಾಂ", "मिज़ोरम"],
    "Nagaland": ["Nagaland", "ನಾಗಾಲ್ಯಾಂಡ್", "नागालैंड"],
    "Odisha": ["Odisha", "ಒಡಿಶಾ", "ओडिशा"],
    "Punjab": ["Punjab", "ಪಂಜಾಬ್", "पंजाब"],
    "Rajasthan": ["Rajasthan", "ರಾಜಸ್ಥಾನ", "राजस्थान"],
    "Sikkim": ["Sikkim", "ಸಿಕ್ಕಿಂ", "सिक्किम"],
    "Tamil Nadu": ["Tamil Nadu", "ತಮಿಳುನಾಡು", "तमिलनाडु"],
    "Telangana": ["Telangana", "ತೆಲಂಗಾಣ", "तेलंगाना"],
    "Tripura": ["Tripura", "ತ್ರಿಪುರ", "त्रिपुरा"],
    "Uttar Pradesh": ["Uttar Pradesh", "ಉತ್ತರ ಪ್ರದೇಶ", "उत्तर प्रदेश"],
    "Uttarakhand": ["Uttarakhand", "ಉತ್ತರಾಖಂಡ", "उत्तराखंड"],
    "West Bengal": ["West Bengal", "ಪಶ್ಚಿಮ ಬಂಗಾಳ", "पश्चिम बंगाल"],
    "Andaman and Nicobar Islands": ["Andaman and Nicobar Islands", "ಅಂಡಮಾನ್ ಮತ್ತು ನಿಕೋಬಾರ್ ದ್ವೀಪಗಳು", "अंडमान और निकोबार द्वीपसमूह"],
    "Chandigarh": ["Chandigarh", "ಚಂಡೀಗಢ", "चंडीगढ़"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli and Daman and Diu", "ದಾದ್ರಾ ಮತ್ತು ನಗರ ಹವೇಲಿ ಹಾಗೂ ದಮನ್ ಮತ್ತು ದಿಯು", "दादरा और नगर हवेली तथा दमन और दीव"],
    "Delhi": ["Delhi", "ದೆಹಲಿ", "दिल्ली"],
    "Jammu and Kashmir": ["Jammu and Kashmir", "ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರ", "जम्मू और कश्मीर"],
    "Ladakh": ["Ladakh", "ಲಡಾಖ್", "लद्दाख"],
    "Lakshadweep": ["Lakshadweep", "ಲಕ್ಷದ್ವೀಪ", "लक्षद्वीप"],
    "Puducherry": ["Puducherry", "ಪುದುಚೇರಿ", "पुदुचेरी"],
    "All India": ["All India", "ಅಖಿಲ ಭಾರತ", "अखिल भारतीय"],
    "Not shared": ["Not shared", "ಹಂಚಿಕೊಂಡಿಲ್ಲ", "साझा नहीं किया"],
    "Scholarship match constellation": ["Scholarship match constellation", "ವಿದ್ಯಾರ್ಥಿವೇತನ ಹೊಂದಾಣಿಕೆ ನಕ್ಷತ್ರಮಂಡಲ", "छात्रवृत्ति मिलान तारामंडल"],
    "Your profile is at the centre. Scholarship schemes orbit by match status, with one line per represented eligibility criterion.": ["Your profile is at the centre. Scholarship schemes orbit by match status, with one line per represented eligibility criterion.", "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮಧ್ಯದಲ್ಲಿದೆ. ಹೊಂದಾಣಿಕೆಯ ಸ್ಥಿತಿಯಂತೆ ಯೋಜನೆಗಳು ಸುತ್ತುತ್ತವೆ; ಪ್ರತಿಯೊಂದು ರೇಖೆಯೂ ಒಂದು ಮಾನದಂಡವನ್ನು ಸೂಚಿಸುತ್ತದೆ.", "आपकी प्रोफ़ाइल केंद्र में है। योजनाएँ मिलान स्थिति के अनुसार घूमती हैं; हर रेखा एक मानदंड दिखाती है।"],
    "You, your student profile": ["You, your student profile", "ನೀವು, ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್", "आप, आपकी छात्र प्रोफ़ाइल"],
    "No represented gaps": ["No represented gaps", "ತೋರಿಸಿರುವ ಅಂತರಗಳಿಲ್ಲ", "दिखाई गई कमी नहीं"],
    "Matched against the criteria represented in this record. Confirm full rules at the official source.": ["Matched against the criteria represented in this record. Confirm full rules at the official source.", "ಈ ದಾಖಲೆಯಲ್ಲಿರುವ ಮಾನದಂಡಗಳೊಂದಿಗೆ ಹೋಲಿಸಲಾಗಿದೆ. ಸಂಪೂರ್ಣ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ದೃಢಪಡಿಸಿ.", "इस रिकॉर्ड के मानदंडों से मिलान किया गया। पूरे नियम आधिकारिक स्रोत पर देखें।"],
    "Some criteria are unknown or unverified. Confirm the current notice at the official source.": ["Some criteria are unknown or unverified. Confirm the current notice at the official source.", "ಕೆಲವು ಮಾನದಂಡಗಳು ತಿಳಿದಿಲ್ಲ ಅಥವಾ ಪರಿಶೀಲಿಸಿಲ್ಲ. ಪ್ರಸ್ತುತ ಸೂಚನೆಯನ್ನು ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ನೋಡಿ.", "कुछ मानदंड अज्ञात या अपुष्ट हैं। वर्तमान सूचना आधिकारिक स्रोत पर देखें।"],
    "Check the official notice to confirm current eligibility": ["Check the official notice to confirm current eligibility", "ಪ್ರಸ್ತುತ ಅರ್ಹತೆಯನ್ನು ದೃಢಪಡಿಸಲು ಅಧಿಕೃತ ಸೂಚನೆ ನೋಡಿ", "वर्तमान पात्रता की पुष्टि के लिए आधिकारिक सूचना देखें"],
    "Share whether you have a disability to check this": ["Share whether you have a disability to check this", "ಪರಿಶೀಲಿಸಲು ಅಂಗವೈಕಲ್ಯವಿದೆಯೇ ಎಂದು ತಿಳಿಸಿ", "जाँचने के लिए बताएँ कि आपको दिव्यांगता है या नहीं"],
    "Requires a student with a disability": ["Requires a student with a disability", "ಅಂಗವೈಕಲ್ಯವಿರುವ ವಿದ್ಯಾರ್ಥಿಗೆ ಮಾತ್ರ", "दिव्यांग छात्र के लिए आवश्यक"],
    "An official notice": ["An official notice", "ಅಧಿಕೃತ ಸೂಚನೆ", "आधिकारिक सूचना"]
  };

  const idsByEnglish = new Map(Object.entries(messages).map(([key, values]) => [values[0], key]));
  const localeIndex = { en: 0, kn: 1, hi: 2 };
  let language = "en";
  let observer = null;

  function localizedText(text) {
    const exactKey = idsByEnglish.get(text);
    if (exactKey) return messages[exactKey][localeIndex[language]];
    const step = text.match(/^STEP 0([123]) OF 03 · (YOUR BASICS|YOUR STUDIES|INCOME & ACCESS)$/);
    if (step && language !== "en") {
      const stepLabel = language === "kn" ? "ಹಂತ" : "चरण";
      const names = language === "kn"
        ? { "YOUR BASICS": "ಮೂಲ ಮಾಹಿತಿ", "YOUR STUDIES": "ಅಧ್ಯಯನ", "INCOME & ACCESS": "ಆದಾಯ ಮತ್ತು ಪ್ರವೇಶ" }
        : { "YOUR BASICS": "मूल जानकारी", "YOUR STUDIES": "पढ़ाई", "INCOME & ACCESS": "आय और पहुँच" };
      return stepLabel + " " + step[1] + " / 3 · " + names[step[2]];
    }
    const values = text.match(/^You: (.+) · Required: (.+)$/);
    if (values && language !== "en") {
      return (language === "kn" ? "ನೀವು: " : "आप: ") + values[1] +
        (language === "kn" ? " · ಅಗತ್ಯ: " : " · ज़रूरी: ") + values[2];
    }
    const incomeGap = text.match(/^Family income is (₹[\d,]+) above the (₹[\d,]+) limit$/);
    if (incomeGap && language !== "en") {
      return language === "kn"
        ? "ಕುಟುಂಬ ಆದಾಯವು " + incomeGap[1] + " ಹೆಚ್ಚಾಗಿ " + incomeGap[2] + " ಮಿತಿಯನ್ನು ಮೀರಿದೆ"
        : "पारिवारिक आय " + incomeGap[1] + " अधिक है; सीमा " + incomeGap[2] + " है";
    }
    const percentageGap = text.match(/^Needs ([\d.]+)%, you entered ([\d.]+)%$/);
    if (percentageGap && language !== "en") {
      return language === "kn"
        ? percentageGap[1] + "% ಅಗತ್ಯ; ನೀವು " + percentageGap[2] + "% ನಮೂದಿಸಿದ್ದೀರಿ"
        : percentageGap[1] + "% चाहिए; आपने " + percentageGap[2] + "% दर्ज किया";
    }
    const genderGap = text.match(/^Open to (female|male) students only$/i);
    if (genderGap && language !== "en") {
      const gender = genderGap[1].toLowerCase() === "female"
        ? (language === "kn" ? "ಮಹಿಳಾ" : "महिला")
        : (language === "kn" ? "ಪುರುಷ" : "पुरुष");
      return language === "kn" ? gender + " ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ" : "केवल " + gender + " छात्रों के लिए";
    }
    const criteriaLabel = text.match(/^Criteria checks for (.+)$/);
    if (criteriaLabel && language !== "en") {
      return (language === "kn" ? "ಮಾನದಂಡ ಪರಿಶೀಲನೆ: " : "मानदंड जाँच: ") + criteriaLabel[1];
    }
    const constellationLabel = text.match(/^Scholarship match constellation for (\d+) schemes$/);
    if (constellationLabel && language !== "en") {
      return language === "kn"
        ? constellationLabel[1] + " ಯೋಜನೆಗಳ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹೊಂದಾಣಿಕೆ ನಕ್ಷತ್ರಮಂಡಲ"
        : constellationLabel[1] + " योजनाओं का छात्रवृत्ति मिलान तारामंडल";
    }
    const readinessLabel = text.match(/^Application readiness: (\d+) percent$/);
    if (readinessLabel && language !== "en") {
      return language === "kn"
        ? "ಅರ್ಜಿ ಸಿದ್ಧತೆ: " + readinessLabel[1] + "%"
        : "आवेदन की तैयारी: " + readinessLabel[1] + "%";
    }
    const criterionState = text.match(/^(.+): (matched|not matched|unknown)$/);
    if (criterionState && language !== "en") {
      const labelKey = idsByEnglish.get(criterionState[1]);
      const label = labelKey ? messages[labelKey][localeIndex[language]] : criterionState[1];
      const state = {
        matched: language === "kn" ? "ಹೊಂದಿದೆ" : "मेल खाता है",
        "not matched": language === "kn" ? "ಹೊಂದಿಲ್ಲ" : "मेल नहीं खाता",
        unknown: language === "kn" ? "ತಿಳಿದಿಲ್ಲ" : "अज्ञात"
      }[criterionState[2]];
      return label + ": " + state;
    }
    const checked = text.match(/^Checked (\d+) of (\d+) schemes · (\d+) criteria$/);
    if (checked && language !== "en") {
      if (language === "kn") return checked[1] + " / " + checked[2] + " ಯೋಜನೆಗಳು ಪರಿಶೀಲನೆ · " + checked[3] + " ಮಾನದಂಡಗಳು";
      return checked[1] + " / " + checked[2] + " योजनाएँ जाँचीं · " + checked[3] + " मानदंड";
    }
    const summary = text.match(/^(\d+) strong · (\d+) partial · (\d+) not a match$/);
    if (summary && language !== "en") {
      if (language === "kn") return summary[1] + " ಉತ್ತಮ · " + summary[2] + " ಭಾಗಶಃ · " + summary[3] + " ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ";
      return summary[1] + " अच्छे · " + summary[2] + " आंशिक · " + summary[3] + " मेल नहीं";
    }
    const count = text.match(/^(\d+) listings?$/);
    if (count && language !== "en") {
      if (language === "kn") return count[1] + " ಪಟ್ಟಿಗಳು";
      return count[1] + " सूचियाँ";
    }
    const closing = text.match(/^Closes in (\d+) days?$/);
    if (closing && language !== "en") {
      if (language === "kn") return closing[1] + " ದಿನಗಳಲ್ಲಿ ಮುಕ್ತಾಯ";
      return closing[1] + " दिनों में बंद";
    }
    const percent = text.match(/^(\d+(?:\.\d+)?)%$/);
    if (percent && language !== "en") return percent[1] + "%";
    if (language !== "en") {
      if (/^Verified \d/.test(text)) return (language === "kn" ? "ಪರಿಶೀಲಿಸಲಾಗಿದೆ " : "सत्यापित ") + text.slice(9);
      if (/^Add your .+ to check this$/.test(text)) {
        const field = text.slice(9, -" to check this".length);
        const fieldTranslations = {
          percentage: language === "kn" ? "ಶೇಕಡಾವಾರು" : "प्रतिशत",
          "course level": language === "kn" ? "ಕೋರ್ಸ್ ಹಂತ" : "पाठ्यक्रम स्तर",
          category: language === "kn" ? "ವರ್ಗ" : "श्रेणी",
          gender: language === "kn" ? "ಲಿಂಗ" : "लिंग",
          stream: language === "kn" ? "ವಿಭಾಗ" : "विषय-धारा",
          state: language === "kn" ? "ರಾಜ್ಯ" : "राज्य"
        };
        const translatedField = fieldTranslations[field] || field;
        return language === "kn" ? "ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ " + translatedField + " ಸೇರಿಸಿ" : "जाँचने के लिए अपना " + translatedField + " जोड़ें";
      }
    }
    return text;
  }

  function keyForText(node) {
    const value = node.nodeValue.trim();
    const direct = idsByEnglish.get(value);
    if (direct) return direct;
    if (node.__i18nKey && messages[node.__i18nKey] &&
        messages[node.__i18nKey].includes(value)) return node.__i18nKey;
    const parentKey = node.parentElement && node.parentElement.dataset.i18n;
    if (parentKey && messages[parentKey] && messages[parentKey].includes(value)) return parentKey;
    return null;
  }

  function translateTextNode(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    const key = keyForText(node);
    if (key) {
      node.__i18nKey = key;
      const parent = node.parentElement;
      if (parent && parent.childElementCount === 0 && parent.childNodes.length === 1) parent.dataset.i18n = key;
      const value = messages[key][localeIndex[language]];
      if (node.nodeValue !== value) node.nodeValue = value;
      return;
    }
    const original = node.__i18nTemplate && node.nodeValue === node.__i18nLastValue
      ? node.__i18nTemplate : node.nodeValue.trim();
    const translated = localizedText(original);
    if (translated !== original.trim()) {
      node.__i18nTemplate = original.trim();
      node.__i18nLastValue = translated;
      node.nodeValue = translated;
    } else if (node.__i18nTemplate) {
      node.__i18nTemplate = original.trim();
      node.__i18nLastValue = translated;
    }
  }

  function translateAttribute(element, attribute, dataAttribute) {
    const current = element.getAttribute(attribute);
    if (!current) return;
    const direct = idsByEnglish.get(current);
    const existing = element.dataset[dataAttribute];
    const key = direct || (existing && messages[existing] &&
      messages[existing].includes(current) ? existing : null);
    if (key) element.dataset[dataAttribute] = key;
    const original = element.dataset[dataAttribute + "Original"] || current;
    if (!key && localizedText(original) === original) return;
    if (!key && !element.dataset[dataAttribute + "Original"]) {
      element.dataset[dataAttribute + "Original"] = current;
    }
    const translated = key ? messages[key][localeIndex[language]] : localizedText(original);
    if (current !== translated) element.setAttribute(attribute, translated);
  }

  function translateRoot(root) {
    const scope = root && root.nodeType === Node.ELEMENT_NODE ? root : document.body;
    if (scope.nodeType === Node.ELEMENT_NODE) {
      translateAttribute(scope, "placeholder", "i18nPlaceholder");
      translateAttribute(scope, "aria-label", "i18nAria");
      translateAttribute(scope, "title", "i18nTitle");
    }
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    if (scope.querySelectorAll) {
      scope.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
        translateAttribute(element, "placeholder", "i18nPlaceholder");
        translateAttribute(element, "aria-label", "i18nAria");
        translateAttribute(element, "title", "i18nTitle");
      });
    }
  }

  function loadFont(selectedLanguage) {
    document.querySelectorAll("link[data-i18n-font]").forEach((link) => link.remove());
    if (selectedLanguage === "en") return;
    const family = selectedLanguage === "kn" ? "Noto+Sans+Kannada" : "Noto+Sans+Devanagari";
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.dataset.i18nFont = selectedLanguage;
    link.href = "https://fonts.googleapis.com/css2?family=" + family + ":wght@400;500;600;700&display=swap";
    document.head.append(link);
  }

  function setLanguage(nextLanguage, persist) {
    language = localeIndex[nextLanguage] === undefined ? "en" : nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    loadFont(language);
    translateRoot(document.body);
    translateRoot(document.head);
    const control = document.querySelector("[data-language-switcher]");
    if (control) control.value = language;
    if (persist !== false) {
      try {
        localStorage.setItem("schemesathi.language", language);
      } catch (error) {
        window.dispatchEvent(new CustomEvent("schemesathi:storage-unavailable"));
      }
    }
    document.dispatchEvent(new CustomEvent("schemesathi:language-change", { detail: { language } }));
  }

  function addSwitcher() {
    const tools = document.querySelector(".header-tools");
    if (!tools || tools.querySelector("[data-language-switcher]")) return;
    const select = document.createElement("select");
    select.className = "language-switcher";
    select.setAttribute("data-language-switcher", "");
    select.setAttribute("aria-label", "Change language");
    select.title = "Change language";
    [["en", "EN"], ["kn", "ಕನ್ನಡ"], ["hi", "हिंदी"]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      select.append(option);
    });
    select.addEventListener("change", () => setLanguage(select.value));
    const commandButton = tools.querySelector(".command-open");
    tools.insertBefore(select, commandButton || null);
  }

  function init() {
    document.querySelectorAll("option:not([value])").forEach((option) => {
      option.value = option.textContent.trim();
    });
    addSwitcher();
    let preferredLanguage = "en";
    try {
      preferredLanguage = localStorage.getItem("schemesathi.language") || "en";
    } catch (error) {
      window.dispatchEvent(new CustomEvent("schemesathi:storage-unavailable"));
    }
    setLanguage(preferredLanguage, false);
    if ("MutationObserver" in window) {
      observer = new MutationObserver((changes) => {
        changes.forEach((change) => {
          change.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
            else if (node.nodeType === Node.ELEMENT_NODE) translateRoot(node);
          });
          if (change.type === "attributes") translateRoot(change.target);
        });
      });
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["placeholder", "aria-label", "title"]
      });
    }
  }

  window.SchemeI18n = {
    t(key) {
      const message = messages[key];
      return message ? message[localeIndex[language]] : key;
    },
    getLanguage() { return language; },
    setLanguage,
    init
  };
  init();
}());
