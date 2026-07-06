const menuLinks = document.querySelectorAll('a[href^="#"]');

menuLinks.forEach(link => {
    link.addEventListener('click', event => {
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#')) {
            event.preventDefault();
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});
// Simple i18n translations (kept in JS for now; can be moved to a JSON file later)
const translations = {
    es: {
        'span.logo': 'RICHARD CHAVEZ',
        'span.role': 'Analista de Ciberseguridad',
        'span.role_description': 'Analista de Ciberseguridad orientado a la defensa (Blue Team / SOC) y la mitigación de fraudes. Impulso el desarrollo seguro mediante prácticas DevSecOps y análisis SAST.',
        'span.role_chip_1': '🛡️ Analista de Ciberseguridad (SOC)',
        'span.role_chip_2': '🔍 Analista a Incidentes NOC/SOC',
        'nav.sobre_mi': 'Sobre mí',
        'nav.experiencias': 'Experiencias',
        'nav.proyectos': 'Proyectos',
        'nav.certificaciones': 'Certificaciones',
        'console.stack': '● Stack Tecnológico Desplegado:',
        'console.event.1': 'Triaje de alertas IoC en entorno crítico BCP.',
        'console.event.2': 'Optimización de reglas Outseer (Falsos positivos reducidos).',
        'console.event.3': 'Mitigación de fraude digital y patrones anómalos.',
        'console.event.4': 'Coordinación de respuesta a incidentes financieros operacionales.',
        'console.specialty': 'Especialidad: Mitigación de Impacto Financiero',
        'section.sobre_mi.title': 'Sobre mí',
        'section.sobre_mi.description': 'Analista SOC e Ingeniero de Sistemas con más de 4 años de experiencia protegiendo entornos corporativos y bancarios críticos (SOC/NOC). Me especializo en la detección, triaje y mitigación de amenazas en tiempo real, así como en la integración de seguridad en el desarrollo (DevSecOps) y prevención del fraude. Con un Máster en Ciberseguridad y base en Madrid, estoy listo para aportar mi capacidad analítica en la defensa activa de infraestructuras digitales.',
        'section.sobre_mi.mision': 'Misión profesional',
        'section.sobre_mi.mision_description': 'Brindar servicios de ciberseguridad que permitan a empresas e instituciones proteger su información, detectar riesgos oportunamente y responder de manera efectiva ante incidentes. Mi objetivo es ofrecer soluciones confiables que reduzcan vulnerabilidades y fortalezcan la seguridad de los entornos tecnológicos.',
        'section.sobre_mi.vision': 'Visión de servicio',
        'section.sobre_mi.vision_description': 'Convertirme en un aliado estratégico para organizaciones que buscan fortalecer su ciberseguridad, ofreciendo soluciones innovadoras, adaptadas a cada entorno y respaldadas por las mejores prácticas del sector. Aspiro a contribuir a un ecosistema digital más seguro, resiliente y preparado frente a las amenazas en constante evolución.',
        'section.experiencias.title': 'Experiencias',
        'experience.tag': '+4 años en ciberseguridad',
        'experience.first.title': 'Analista de Ciberseguridad - Prevención de Fraude Bancario',
        'experience.first.company': 'Neosecure SAC - Banco Formosa',
        'experience.first.responsibility_1': 'Diseñé y optimicé reglas de detección de fraude sobre la plataforma Outseer para entidades del sector financiero.',
        'experience.first.responsibility_2': 'Implementé mejoras en controles preventivos y detectivos reduciendo falsos positivos y aumentando la eficacia del motor de fraude.',
        'experience.first.responsibility_3': 'Analicé casos de fraude digital, identificando patrones de comportamiento anómalos y proponiendo nuevas reglas de mitigación.',
        'experience.first.responsibility_4': 'Gestioné casos de investigación de fraude coordinando con áreas de riesgos y operaciones.',
        'experience.first.responsibility_5': 'Participé en iniciativas de mejora continua para fortalecer la postura de seguridad y prevención del fraude.',
        'experience.second.title': 'Analista IT y Ciberseguridad (SOC/NOC)',
        'experience.second.company': 'Neosecure SAC - Banco de Credito del Perú',
        'experience.second.responsibility_1': 'Monitoreo, detección y respuesta a incidentes mediante SIEM (Securonix), SOAR (Cortex XSOAR) y EDR (CrowdStrike / Microsoft Defender) en un entorno bancario crítico.',
        'experience.second.responsibility_2': 'Ejecución de triaje y clasificación de alertas, validación de amenazas con riesgo de impacto financiero e investigación de IoC.',
        'experience.second.responsibility_3': 'Liderazgo en la documentación y resolución de incidentes complejos, asegurando acciones post-mitigación para evitar recurrencias.',
        'experience.second.responsibility_4': 'Participación activa en el Grupo de Respuesta a Incidentes Operacionales (GRIO) y apoyo a controles de detección de fraude.',
        'experience.third.title': 'Analista IT de Ciberseguridad',
        'experience.third.company': 'HITSS Perú SAC - Proyecto SOC CLARO',
        'experience.third.responsibility_1': 'Cumplimiento de niveles de servicio (SLA) y resolución de fallas críticas en plataformas de seguridad.',
        'experience.third.responsibility_2': 'Soporte técnico sobre plataformas IT, gestión de incidencias y escalamiento.',
        'experience.third.responsibility_3': 'Documentación técnica de procesos, mantenimiento y validación de sistemas tras cambios (testing operativo).',
        'experience.fourth.title': 'Analista de Soporte de Redes y Sistemas',
        'experience.fourth.company': 'ON Empresas',
        'experience.fourth.responsibility_1': 'Administración y troubleshooting de NGFW FortiGate y Palo Alto.',
        'experience.fourth.responsibility_2': 'Configuración de VPN y servicios de conectividad; soporte de redes y sistemas corporativos.',
        'experience.fourth.responsibility_3': 'Resolución de incidencias de clientes (N1/N2) y monitorización de infraestructura IT.',
        'experience.fifth.title': 'Operador de Sistemas e Infraestructura',
        'experience.fifth.company': 'Canvia',
        'experience.fifth.responsibility_1': 'Gestión de seguridad de endpoints mediante Sophos y McAfee Agent vía ePO.',
        'experience.fifth.responsibility_2': 'Administración de Active Directory, Microsoft 365 y Exchange Online.',
        'experience.fifth.responsibility_3': 'Monitorización de servidores Windows/Linux, resolución de incidencias y documentación de procesos.',
        'experience.sixth.title': 'Operador IT (NOC)',
        'experience.sixth.company': 'Anida Latam',
        'experience.sixth.responsibility_1': 'Gestión de incidencias bajo metodología ITIL y monitorización de infraestructura IT.',
        'experience.sixth.responsibility_2': 'Configuración de VPN, soporte técnico en sistemas y aplicaciones, y documentación de cambios.',
        'experience.seventh.title': 'Analista de Soporte de Redes y Sistemas',
        'experience.seventh.company': 'Netaxion - Proyecto Anglo American',
        'experience.seventh.responsibility_1': 'Monitorización de infraestructura IT y OT; gestión de tickets en ServiceNow.',
        'experience.seventh.responsibility_2': 'Soporte técnico, troubleshooting y documentación de incidencias y SLA.',
        'experience.eighth.title': 'Practicante de Service Desk IT',
        'experience.eighth.company': 'Compartamos Banco',
        'experience.eighth.responsibility_1': 'Soporte técnico a usuarios (hardware y software) y gestión de usuarios en Active Directory.',
        'experience.eighth.responsibility_2': 'Administración de tickets (SysAid), consultas SQL, creación/actualización de queries y control de accesos.',
        'experience.ninth.title': 'Practicante NOC/SOC',
        'experience.ninth.company': 'Grupo Electrodata',
        'experience.ninth.responsibility_1': 'Monitorización de redes y sistemas, soporte técnico N1 y elaboración de reportes técnicos.',
        'experience.ninth.responsibility_2': 'Administración y troubleshooting de firewalls Check Point, F5 BIG-IP y Netscout.',
        'section.proyectos.title': 'Mis Proyectos',
        'project.first.title': 'Implementación DevSecOps para aplicación web',
        'project.first.description': 'Implementación de un pipeline DevSecOps para una aplicación web, integrando prácticas de desarrollo seguro, automatización de despliegues y controles de seguridad durante todo el ciclo de vida del software.',
        'project.second.title': 'Auditoría SAST – Company Management Platform',
        'project.second.description': 'Auditoría de seguridad estática (SAST) realizada sobre una aplicación empresarial, identificando vulnerabilidades de código y proponiendo medidas de remediación alineadas con OWASP Top 10.',
        'project.button.view': 'Ver proyecto',
        'section.certificaciones.title': 'Certificaciones',
        'certification.ciberseguridad.title': 'Ciberseguridad',
        'certification.ciberseguridad.description': 'Ethical Hacking, Lead Cybersecurity, Cyber Forensics',
        'certification.estandares.title': 'Estándares',
        'certification.estandares.description': 'Implementador ISO 27001, ITIL 4 Foundation, Fundamentos ISO 20000.',
        'certification.redes.title': 'Redes',
        'certification.redes.description': 'Cisco CCNA y CCNP; Fortinet NSE4 y NSE5.',
        'footer.brand.role': 'Analista de Ciberseguridad',
        'footer.contact.title': 'Contacto',
        'footer.social.title': 'Redes',
        'btn.view_projects': 'Ver mis proyectos',
        'btn.about_me': 'Sobre mí'
    },
    en: {
        'span.logo': 'RICHARD CHAVEZ',
        'span.role': 'Cybersecurity Analyst',
        'span.role_description': 'Cybersecurity Analyst focused on defense (Blue Team / SOC) and fraud mitigation. I drive secure development through DevSecOps practices and SAST analysis.',
        'span.role_chip_1': '🛡️ Cybersecurity Analyst (SOC)',
        'span.role_chip_2': '🔍 Incident Response Analyst NOC/SOC',
        'console.stack': '● Deployed Technology Stack:',
        'console.event.1': 'IoC alert triage in critical BCP environment.',
        'console.event.2': 'Outseer rules optimization (Reduced false positives).',
        'console.event.3': 'Digital fraud mitigation and anomaly pattern identification.',
        'console.event.4': 'Coordination of response to operational financial incidents.',
        'console.specialty': 'Specialty: Financial Impact Mitigation',
        'nav.sobre_mi': 'About me',
        'nav.experiencias': 'Experience',
        'nav.proyectos': 'Projects',
        'nav.certificaciones': 'Certifications',
        'section.sobre_mi.title': 'About me',
        'section.sobre_mi.description': 'SOC Analyst and Systems Engineer with over 4 years of experience protecting critical corporate and banking environments (SOC/NOC). I specialize in real-time threat detection, triage, and mitigation, as well as integrating security into development (DevSecOps) and fraud prevention. With a Master’s in Cybersecurity and based in Madrid, I am ready to contribute my analytical skills to the active defense of digital infrastructures.',
        'section.sobre_mi.mision': 'Professional mission',
        'section.sobre_mi.mision_description': 'Provide cybersecurity services that allow companies and institutions to protect their information, detect risks in time, and respond effectively to incidents. My goal is to deliver reliable solutions that reduce vulnerabilities and strengthen the security of technological environments.',
        'section.sobre_mi.vision': 'Service vision',
        'section.sobre_mi.vision_description': 'Become a strategic ally for organizations seeking to strengthen their cybersecurity, offering innovative solutions tailored to each environment and supported by best practices in the sector. I aim to contribute to a safer, more resilient digital ecosystem prepared for ever-evolving threats.',
        'section.experiencias.title': 'Experience',
        'experience.tag': '+4 years in cybersecurity',
        'experience.first.title': 'Cybersecurity Analyst - Banking Fraud Prevention',
        'experience.first.company': 'Neosecure SAC - Banco Formosa',
        'experience.first.responsibility_1': 'Designed and optimized fraud detection rules on the Outseer platform for financial sector entities.',
        'experience.first.responsibility_2': 'Implemented improvements in preventive and detective controls, reducing false positives and increasing the effectiveness of the fraud engine.',
        'experience.first.responsibility_3': 'Analyzed digital fraud cases, identified anomalous behavior patterns, and proposed new mitigation rules.',
        'experience.first.responsibility_4': 'Managed fraud investigation cases in coordination with risk and operations teams.',
        'experience.first.responsibility_5': 'Participated in continuous improvement initiatives to strengthen security posture and fraud prevention.',
        'experience.second.title': 'IT and Cybersecurity Analyst (SOC/NOC)',
        'experience.second.company': 'Neosecure SAC - Banco de Crédito del Perú',
        'experience.second.responsibility_1': 'Monitoring, detection, and incident response through SIEM (Securonix), SOAR (Cortex XSOAR), and EDR (CrowdStrike / Microsoft Defender) in a critical banking environment.',
        'experience.second.responsibility_2': 'Executed alert triage and classification, validated threats with financial impact risk, and investigated IoCs.',
        'experience.second.responsibility_3': 'Led the documentation and resolution of complex incidents, ensuring post-mitigation actions to prevent recurrence.',
        'experience.second.responsibility_4': 'Actively participated in the Operational Incident Response Group (GRIO) and supported fraud detection controls.',
        'experience.third.title': 'IT Cybersecurity Analyst',
        'experience.third.company': 'HITSS Perú SAC - CLARO SOC Project',
        'experience.third.responsibility_1': 'Ensured service level compliance (SLA) and resolved critical failures in security platforms.',
        'experience.third.responsibility_2': 'Provided technical support on IT platforms, incident management, and escalation.',
        'experience.third.responsibility_3': 'Documented technical processes, maintenance, and system validation after changes (operational testing).',
        'experience.fourth.title': 'Network and Systems Support Analyst',
        'experience.fourth.company': 'ON Empresas',
        'experience.fourth.responsibility_1': 'Administration and troubleshooting of FortiGate and Palo Alto NGFWs.',
        'experience.fourth.responsibility_2': 'Configured VPN and connectivity services; provided support for corporate networks and systems.',
        'experience.fourth.responsibility_3': 'Resolved customer incidents (N1/N2) and monitored IT infrastructure.',
        'experience.fifth.title': 'Systems and Infrastructure Operator',
        'experience.fifth.company': 'Canvia',
        'experience.fifth.responsibility_1': 'Managed endpoint security through Sophos and McAfee Agent via ePO.',
        'experience.fifth.responsibility_2': 'Administered Active Directory, Microsoft 365, and Exchange Online.',
        'experience.fifth.responsibility_3': 'Monitored Windows/Linux servers, resolved incidents, and documented processes.',
        'experience.sixth.title': 'IT Operator (NOC)',
        'experience.sixth.company': 'Anida Latam',
        'experience.sixth.responsibility_1': 'Managed incidents under ITIL methodology and monitored IT infrastructure.',
        'experience.sixth.responsibility_2': 'Configured VPNs, provided technical support for systems and applications, and documented changes.',
        'experience.seventh.title': 'Network and Systems Support Analyst',
        'experience.seventh.company': 'Netaxion - Anglo American Project',
        'experience.seventh.responsibility_1': 'Monitored IT and OT infrastructure; managed tickets in ServiceNow.',
        'experience.seventh.responsibility_2': 'Provided technical support, troubleshooting, and documentation of incidents and SLAs.',
        'experience.eighth.title': 'IT Service Desk Intern',
        'experience.eighth.company': 'Compartamos Banco',
        'experience.eighth.responsibility_1': 'Provided technical support to users (hardware and software) and managed user accounts in Active Directory.',
        'experience.eighth.responsibility_2': 'Administered tickets in SysAid, ran SQL queries, created/updated queries, and managed access controls.',
        'experience.ninth.title': 'NOC/SOC Intern',
        'experience.ninth.company': 'Grupo Electrodata',
        'experience.ninth.responsibility_1': 'Monitored networks and systems, provided N1 technical support, and prepared technical reports.',
        'experience.ninth.responsibility_2': 'Administered and troubleshot Check Point, F5 BIG-IP, and Netscout firewalls.',
        'section.proyectos.title': 'My Projects',
        'project.first.title': 'DevSecOps implementation for web application',
        'project.first.description': 'Implemented a DevSecOps pipeline for a web application, integrating secure development practices, deployment automation, and security controls throughout the software lifecycle.',
        'project.second.title': 'SAST Audit – Company Management Platform',
        'project.second.description': 'Static application security testing (SAST) performed on an enterprise application, identifying code vulnerabilities and proposing remediation measures aligned with OWASP Top 10.',
        'project.button.view': 'View project',
        'section.certificaciones.title': 'Certifications',
        'certification.ciberseguridad.title': 'Cybersecurity',
        'certification.ciberseguridad.description': 'Ethical Hacking, Lead Cybersecurity, Cyber Forensics',
        'certification.estandares.title': 'Standards',
        'certification.estandares.description': 'ISO 27001 Implementer, ITIL 4 Foundation, ISO 20000 Fundamentals.',
        'certification.redes.title': 'Networks',
        'certification.redes.description': 'Cisco CCNA and CCNP; Fortinet NSE4 and NSE5.',
        'footer.brand.role': 'Cybersecurity Analyst',
        'footer.contact.title': 'Contact',
        'footer.social.title': 'Social',
        'btn.view_projects': 'View my projects',
        'btn.about_me': 'About me'
    }
};

function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key && translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'es' ? 'ES' : 'EN';
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
}

document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('lang') || 'es';
    applyLanguage(saved);
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const current = localStorage.getItem('lang') || 'es';
            const next = current === 'es' ? 'en' : 'es';
            applyLanguage(next);
        });
    }

    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('show');
            mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('show');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
});
