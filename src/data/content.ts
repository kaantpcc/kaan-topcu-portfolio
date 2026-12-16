import type { Language } from "../hooks/useLanguage";

export const content = {
  en: {
    loading: "Initializing portfolio...",
    nav: [
      { label: "About", href: "about" },
      { label: "Experience", href: "experience" },
      { label: "Projects", href: "projects" },
      { label: "Stack", href: "stack" },
      { label: "Contact", href: "contact" }
    ],
    hero: {
      label: "backend systems • APIs • integrations",
      name: "Kaan Topcu",
      title: "Backend Developer",
      description:
        "Backend developer working mainly with Java and Spring Boot. I'm most interested in banking and payment systems.",
      secondary:
        "Working with Java, Spring Boot, Node.js, ASP.NET Core, PostgreSQL, Redis, RabbitMQ, Docker, and Kong API Gateway.",
      ctas: {
        projects: "View Projects",
        cv: "Download CV",
        github: "GitHub",
        linkedin: "LinkedIn"
      },
      scroll: "Scroll down"
    },
    about: {
      eyebrow: "About",
      title: "Who I Am",
      paragraphs: [
        "I'm a Computer Engineering graduate from Kocaeli University. Java and Spring Boot are my main focus, and I've also worked with Node.js and .NET on the backend, and React and Vue on the frontend.",
        "I've worked at both a corporate software company and a startup. At the corporate one, I learned how to work on a large product used by enterprise customers. At the startup, I talked to customers directly and learned to turn what they needed into a working solution quickly.",
        "I want to keep improving in microservices and distributed systems, and move towards software architecture over time."
      ],
      markers: ["Clean code", "Performance", "Banking & payments"],
      education: {
        label: "Education",
        school: "Kocaeli University",
        department: "Computer Engineering (Bachelor's)",
        date: "Sep 2022 – Jul 2026",
        gpa: "GPA 3.35 / 4.00"
      }
    },
    projects: {
      eyebrow: "Selected work",
      title: "Backend systems with clear service boundaries.",
      intro:
        "A ledger library for Java, the backend of a finance app, an API gateway, and a real-time game backend.",
      nextLabel: "Next",
      items: [
        {
          title: "Kasa",
          role: "Creator & Maintainer",
          date: "Nov 2026 – Present",
          description:
            "Open-source double-entry ledger library for Java. Apps with wallets, seller payments or prepaid credit can use it instead of keeping a single balance column and updating it.",
          highlights: [
            "Records every money movement with double-entry bookkeeping. Records are never edited or deleted.",
            "Handles holds, partial refunds, reversals and account statements.",
            "Records a retried request only once.",
            "Links transactions with SHA-256, so a changed record can be detected.",
            "Tested on Java 21 and 25 with unit, property-based and mutation tests."
          ],
          next: "PostgreSQL storage, a Spring Boot REST service, and bank payouts with the Saga pattern.",
          stack: ["Java", "Maven", "JUnit", "GitHub Actions", "SonarQube"],
          links: [
            { label: "GitHub", url: "https://github.com/kaantpcc/kasa" },
            { label: "Maven Central", url: "https://central.sonatype.com/artifact/dev.kaantopcu.kasa/kasa-core" }
          ]
        },
        {
          title: "Spendly",
          role: "Backend & AI Developer",
          date: "Oct 2025 – Jul 2026",
          description:
            "Personal finance assistant for iOS, built as a two-person graduation project to take the manual work out of tracking spending. The user adds a receipt, and the app reads it, sorts the spending into categories and answers questions about it. I built the backend and the AI services.",
          highlights: [
            "Built the API with Java and Spring Boot, using PostgreSQL, Spring Security with JWT, and Redis for caching, idempotency keys and rate limiting on login.",
            "Wrote Python services with FastAPI that read receipts with OCR and categorize them, connected to the backend through RabbitMQ so receipts are processed in the background.",
            "Built a chat assistant that uses an LLM to turn the user's question into SQL, checks the query before running it, and answers from the user's own data.",
            "Deployed it on an Ubuntu VPS over SSH and tuned the JVM settings."
          ],
          stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Redis", "RabbitMQ", "Python", "FastAPI", "OCR", "LLM", "NL2SQL"]
        },
        {
          title: "KOU Mobile API Gateway",
          role: "Backend / API Gateway Architecture",
          description:
            "Built the API gateway for KOU Mobile with ASP.NET Core and Kong, handling routing, authentication and request management for internal services. Added JWT-based access control, monitoring, logging and rate limiting, and standardized how the APIs are used.",
          highlights: [
            "Centralized API routing and request management",
            "JWT-based authentication and access control",
            "Monitoring, logging, and rate limiting",
            "Standardized API governance across 30+ internal microservices",
            "Reduced request errors by approximately 15%"
          ],
          stack: ["ASP.NET Core", "Kong", "JWT", "Microservices", "Logging", "Rate Limiting"],
          architecture: ["Client", "Kong Gateway", "Auth / Logging / Rate Limit", "Internal Services"]
        },
        {
          title: "WordBrust",
          role: "Lead Backend Developer",
          description:
            "Designed and developed the backend for a real-time multiplayer word game using Node.js, PostgreSQL, and Socket.IO. Implemented authentication flows with JWT and OAuth 2.0, handled real-time game communication, and prepared the backend for Docker-based deployment.",
          highlights: [
            "Real-time multiplayer game backend",
            "Socket.IO-based event communication",
            "JWT and OAuth 2.0 authentication",
            "PostgreSQL-based persistence",
            "Docker-based deployment setup"
          ],
          stack: ["Node.js", "PostgreSQL", "Socket.IO", "JWT", "OAuth 2.0", "Docker"],
          links: [{ label: "GitHub", url: "https://github.com/kaantpcc/wordbrust-server" }]
        }
      ]
    },
    additionalWork: {
      eyebrow: "More on GitHub",
      title: "Additional public repositories.",
      intro:
        "Smaller repositories and learning projects that show practice across backend, frontend, data workflows, and API integrations.",
      viewMore: "View more on GitHub",
      items: [
        {
          title: "Football App",
          label: "Full Stack",
          description: "React and ASP.NET Core football application with JWT authentication, PostgreSQL, Docker support, and league data workflows.",
          stack: ["React", "ASP.NET Core", "PostgreSQL", "JWT", "Docker"],
          url: "https://github.com/kaantpcc/football-app"
        },
        {
          title: "Big Data Analysis",
          label: "Data Pipeline",
          description: "University big data project using Docker, Kafka, Spark Streaming, Delta Lake, notebooks, and ML-oriented analysis workflows.",
          stack: ["Docker", "Kafka", "Spark", "Python", "MLflow"],
          url: "https://github.com/kaantpcc/big-data-analysis"
        },
        {
          title: "Event App",
          label: "Backend API",
          description: "Express.js backend practice project with JWT authentication, PostgreSQL, Sequelize, file uploads, event participation, and messaging routes.",
          stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "JWT"],
          url: "https://github.com/kaantpcc/event-app"
        },
        {
          title: "KOU Fatura Sistemi",
          label: "ASP.NET MVC",
          description: "ASP.NET Core MVC billing system project with SQL Server persistence and server-rendered application workflows.",
          stack: ["ASP.NET Core", "MSSQL", "MVC", "EF Core"],
          url: "https://github.com/kaantpcc/KOU-Fatura-Sistemi"
        }
      ]
    },
    experience: {
      eyebrow: "Experience",
      title: "Experience shaped around production backend delivery.",
      intro: "Roles spanning REST APIs, integrations, business process tools, and API gateways.",
      items: [
        {
          company: "BitkaSoft",
          title: "Junior Backend Developer, part-time",
          date: "Dec 2025 – Apr 2026",
          highlights: [
            "Built Node.js integrations for Kommo CRM, which our small business customers used to run ad and sales campaigns on WhatsApp, Instagram and TikTok.",
            "Built AI chatbots for these channels using RAG. We stored customer data as vectors in the database, so the LLM could find the right information when handling a request.",
            "Built REST APIs and authentication in Node.js, worked on the PostgreSQL database and optimized slow queries.",
            "Talked to customers directly and turned what they needed into working features."
          ]
        },
        {
          company: "Emakin",
          title: "Full Stack Developer Intern",
          date: "Jul 2025 – Aug 2025",
          highlights: [
            "Designed, built and updated business processes on Emakin BPM, including their XML configuration and their screens in HTML, CSS and JavaScript.",
            "Integrated .NET Framework services and REST APIs, and wrote SQL queries for data and reporting.",
            "Worked on Arbalet, the AI chatbot on wiki.emakin.com used by thousands of enterprise users, with .NET Core and Vue.js."
          ]
        },
        {
          company: "KOU Embedded Systems Lab",
          title: "Full Stack Developer, part-time",
          date: "Mar 2024 – Apr 2025",
          highlights: [
            "Built the API gateway for KOU Mobile: rewrote older APIs as .NET 8 Web API services and put them behind Kong API Gateway on Docker, with JWT authentication, rate limiting, TCP logging, and monitoring with Prometheus and Grafana.",
            "Standardized API practices across 30+ internal microservices, which cut request errors by about 15%.",
            "Built web applications for the university with ASP.NET Core MVC, MSSQL, React, Node.js and PostgreSQL, including REST APIs and database design."
          ]
        }
      ]
    },
    stack: {
      eyebrow: "Technical stack",
      title: "Tools selected for dependable product and service design.",
      intro: "Technologies I use to design, build, and maintain backend systems, APIs, and supporting interfaces.",
      categories: [
        {
          name: "API & Backend Services",
          description: "Service boundaries, REST APIs, backend workflows, and production service logic.",
          items: ["Java", "Spring Boot", "Node.js", "Express", "ASP.NET Core", "FastAPI", "REST APIs"]
        },
        {
          name: "Frontend Interfaces",
          description: "React and Vue interfaces around backend systems, dashboards, and product workflows.",
          items: ["React", "Vue.js", "TypeScript", "Vite", "Tailwind CSS"]
        },
        {
          name: "Data & Cache",
          description: "Relational models, query performance, persistence, and fast access layers.",
          items: ["PostgreSQL", "MSSQL", "Redis"]
        },
        {
          name: "Architecture & Security",
          description: "Service communication, API gateways, authentication, and access control.",
          items: ["Microservices", "RabbitMQ", "Kong API Gateway", "Spring Security", "JWT", "OAuth 2.0"]
        },
        {
          name: "Build, Test & Monitoring",
          description: "Builds, tests, CI, containers, API testing, and service monitoring.",
          items: ["Maven", "JUnit", "GitHub Actions", "Docker", "Git", "Postman", "Prometheus", "Grafana"]
        },
        {
          name: "AI",
          description: "Chatbots that find customer data with RAG, and an assistant that answers questions by turning them into SQL.",
          items: ["LLM", "RAG", "NL2SQL"]
        }
      ]
    },
    contact: {
      title: "Let’s talk.",
      description: "I’m open to backend roles, especially in banking and payment systems.",
      footer: "Designed and built with a focus on clarity, performance, and backend engineering."
    },
    notFound: {
      title: "404",
      headline: "Oops! Page not found",
      description: "Looks like this route got lost in the backend.\nLet’s get you back on track.",
      button: "Back to Home",
      technical: "GET /unknown-route → 404 Not Found",
      traceTitle: "Route Trace",
      traceDescription: "Request could not be resolved",
      traceRows: [
        ["GET", "/unknown-route"],
        ["MATCH", "no route handler"],
        ["RETURN", "404 Not Found"]
      ],
      flow: ["Client", "Router", "Fallback", "Home"]
    }
  },
  tr: {
    loading: "Portfolyo başlatılıyor...",
    nav: [
      { label: "Hakkımda", href: "about" },
      { label: "Deneyim", href: "experience" },
      { label: "Projeler", href: "projects" },
      { label: "Teknolojiler", href: "stack" },
      { label: "İletişim", href: "contact" }
    ],
    hero: {
      label: "backend sistemler • API’ler • entegrasyonlar",
      name: "Kaan Topcu",
      title: "Backend Developer",
      description:
        "Ağırlıklı olarak Java ve Spring Boot ile çalışan bir backend developer’ım. En çok bankacılık ve ödeme sistemleriyle ilgileniyorum.",
      secondary:
        "Java, Spring Boot, Node.js, ASP.NET Core, PostgreSQL, Redis, RabbitMQ, Docker ve Kong API Gateway ile çalışıyorum.",
      ctas: {
        projects: "Projeleri Gör",
        cv: "CV İndir",
        github: "GitHub",
        linkedin: "LinkedIn"
      },
      scroll: "Aşağı kaydır"
    },
    about: {
      eyebrow: "Hakkımda",
      title: "Ben Kimim",
      paragraphs: [
        "Kocaeli Üniversitesi Bilgisayar Mühendisliği mezunuyum. Ana odağım Java ve Spring Boot; backend tarafında Node.js ve .NET, frontend tarafında React ve Vue ile de çalıştım.",
        "Hem kurumsal bir yazılım şirketinde hem de bir startup’ta çalıştım. Kurumsal tarafta, kurumsal müşterilerin kullandığı büyük bir ürün üzerinde çalışmayı öğrendim. Startup’ta müşterilerle doğrudan konuştum ve ihtiyaçlarını hızlıca çalışan bir çözüme dönüştürmeyi öğrendim.",
        "Mikroservisler ve dağıtık sistemlerde kendimi geliştirmeye devam etmek ve zamanla yazılım mimarisine doğru ilerlemek istiyorum."
      ],
      markers: ["Temiz kod", "Performans", "Bankacılık & ödeme"],
      education: {
        label: "Eğitim",
        school: "Kocaeli Üniversitesi",
        department: "Bilgisayar Mühendisliği (Lisans)",
        date: "Eyl 2022 – Tem 2026",
        gpa: "GNO 3.35 / 4.00"
      }
    },
    projects: {
      eyebrow: "Seçili projeler",
      title: "Servis sınırları net backend sistemleri.",
      intro:
        "Java için bir defter kütüphanesi, bir finans uygulamasının backend’i, bir API gateway ve gerçek zamanlı bir oyun backend’i.",
      nextLabel: "Sırada",
      items: [
        {
          title: "Kasa",
          role: "Creator & Maintainer",
          date: "Kas 2026 – Günümüz",
          description:
            "Java için açık kaynaklı, çift taraflı kayıt (double-entry) defter kütüphanesi. Cüzdan, satıcı ödemeleri ya da ön ödemeli kredi içeren uygulamalar, tek bir bakiye sütunu tutup onu güncellemek yerine bunu kullanabilir.",
          highlights: [
            "Her para hareketini çift taraflı kayıtla tutar. Kayıtlar hiçbir zaman düzenlenmez ya da silinmez.",
            "Bloke tutarları, kısmi iadeleri, ters kayıtları ve hesap ekstrelerini yönetir.",
            "Tekrar gönderilen bir isteği yalnızca bir kez kaydeder.",
            "İşlemleri SHA-256 ile birbirine bağlar; böylece değiştirilmiş bir kayıt fark edilebilir.",
            "Java 21 ve 25 üzerinde unit, property-based ve mutation testleriyle test edildi."
          ],
          next: "PostgreSQL depolama, Spring Boot REST servisi ve Saga pattern ile banka ödemeleri.",
          stack: ["Java", "Maven", "JUnit", "GitHub Actions", "SonarQube"],
          links: [
            { label: "GitHub", url: "https://github.com/kaantpcc/kasa" },
            { label: "Maven Central", url: "https://central.sonatype.com/artifact/dev.kaantopcu.kasa/kasa-core" }
          ]
        },
        {
          title: "Spendly",
          role: "Backend & AI Developer",
          date: "Eki 2025 – Tem 2026",
          description:
            "Harcama takibindeki elle yapılan işi ortadan kaldırmak için iki kişilik bir bitirme projesi olarak geliştirilen, iOS için kişisel finans asistanı. Kullanıcı bir fiş ekliyor; uygulama fişi okuyor, harcamayı kategorilere ayırıyor ve bununla ilgili soruları cevaplıyor. Backend’i ve AI servislerini ben geliştirdim.",
          highlights: [
            "API’yi Java ve Spring Boot ile geliştirdim; PostgreSQL, JWT ile Spring Security ve önbellek, idempotency anahtarları ve girişte rate limiting için Redis kullandım.",
            "Fişleri OCR ile okuyup kategorilere ayıran Python servislerini FastAPI ile yazdım ve backend’e RabbitMQ ile bağladım; böylece fişler arka planda işleniyor.",
            "Kullanıcının sorusunu LLM ile SQL’e çeviren, sorguyu çalıştırmadan önce kontrol eden ve cevabı kullanıcının kendi verisinden veren bir sohbet asistanı geliştirdim.",
            "Uygulamayı SSH üzerinden bir Ubuntu VPS’e deploy ettim ve JVM ayarlarını yaptım."
          ],
          stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Redis", "RabbitMQ", "Python", "FastAPI", "OCR", "LLM", "NL2SQL"]
        },
        {
          title: "KOU Mobile API Gateway",
          role: "Backend / API Gateway Architecture",
          description:
            "KOU Mobile için ASP.NET Core ve Kong ile, iç servislerin yönlendirme, kimlik doğrulama ve istek yönetimini üstlenen API gateway’i geliştirdim. JWT tabanlı erişim kontrolü, izleme, loglama ve rate limiting ekledim ve API’lerin kullanımını standart hale getirdim.",
          highlights: [
            "Merkezi API yönlendirme ve istek yönetimi",
            "JWT tabanlı kimlik doğrulama ve erişim kontrolü",
            "İzleme, loglama ve rate limiting",
            "30+ iç mikroservis için standart API yönetişimi",
            "İstek hata oranında yaklaşık %15 azalma"
          ],
          stack: ["ASP.NET Core", "Kong", "JWT", "Microservices", "Logging", "Rate Limiting"],
          architecture: ["İstemci", "Kong Gateway", "Auth / Loglama / Rate Limit", "İç Servisler"]
        },
        {
          title: "WordBrust",
          role: "Lead Backend Developer",
          description:
            "Node.js, PostgreSQL ve Socket.IO kullanarak gerçek zamanlı çok oyunculu bir kelime oyununun backend tarafını tasarladım ve geliştirdim. JWT ve OAuth 2.0 tabanlı kimlik doğrulama akışlarını oluşturdum, gerçek zamanlı oyun iletişimini yönettim ve Docker tabanlı dağıtım yapısını hazırladım.",
          highlights: [
            "Gerçek zamanlı multiplayer oyun backend’i",
            "Socket.IO tabanlı olay iletişimi",
            "JWT ve OAuth 2.0 kimlik doğrulama",
            "PostgreSQL tabanlı veri yönetimi",
            "Docker tabanlı dağıtım hazırlığı"
          ],
          stack: ["Node.js", "PostgreSQL", "Socket.IO", "JWT", "OAuth 2.0", "Docker"],
          links: [{ label: "GitHub", url: "https://github.com/kaantpcc/wordbrust-server" }]
        }
      ]
    },
    additionalWork: {
      eyebrow: "GitHub’da daha fazlası",
      title: "Ek public repository’ler.",
      intro:
        "Backend, frontend, veri iş akışları ve API entegrasyonları tarafında pratik yaptığım daha küçük repository ve öğrenme projeleri.",
      viewMore: "GitHub’da daha fazlasını gör",
      items: [
        {
          title: "Football App",
          label: "Full Stack",
          description: "JWT kimlik doğrulama, PostgreSQL, Docker desteği ve lig verisi iş akışları içeren React ve ASP.NET Core futbol uygulaması.",
          stack: ["React", "ASP.NET Core", "PostgreSQL", "JWT", "Docker"],
          url: "https://github.com/kaantpcc/football-app"
        },
        {
          title: "Big Data Analysis",
          label: "Veri Pipeline",
          description: "Docker, Kafka, Spark Streaming, Delta Lake, notebook’lar ve ML odaklı analiz iş akışları içeren üniversite büyük veri projesi.",
          stack: ["Docker", "Kafka", "Spark", "Python", "MLflow"],
          url: "https://github.com/kaantpcc/big-data-analysis"
        },
        {
          title: "Event App",
          label: "Backend API",
          description: "JWT kimlik doğrulama, PostgreSQL, Sequelize, dosya yükleme, etkinlik katılımı ve mesajlaşma route’ları içeren Express.js backend pratik projesi.",
          stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "JWT"],
          url: "https://github.com/kaantpcc/event-app"
        },
        {
          title: "KOU Fatura Sistemi",
          label: "ASP.NET MVC",
          description: "SQL Server veri kalıcılığı ve server-rendered uygulama iş akışları içeren ASP.NET Core MVC fatura sistemi projesi.",
          stack: ["ASP.NET Core", "MSSQL", "MVC", "EF Core"],
          url: "https://github.com/kaantpcc/KOU-Fatura-Sistemi"
        }
      ]
    },
    experience: {
      eyebrow: "Deneyim",
      title: "Üretim ortamına yönelik backend geliştirme deneyimi.",
      intro: "REST API’ler, entegrasyonlar, iş süreci araçları ve API gateway’ler üzerine roller.",
      items: [
        {
          company: "BitkaSoft",
          title: "Junior Backend Developer, yarı zamanlı",
          date: "Ara 2025 – Nis 2026",
          highlights: [
            "Kommo CRM için Node.js entegrasyonları geliştirdim; küçük işletme müşterilerimiz WhatsApp, Instagram ve TikTok üzerindeki reklam ve satış kampanyalarını bununla yürütüyordu.",
            "Bu kanallar için RAG kullanan AI chatbot’lar geliştirdim. Müşteri verilerini veritabanında vektör olarak sakladık; böylece LLM bir isteği işlerken doğru bilgiyi bulabiliyordu.",
            "Node.js ile REST API’ler ve kimlik doğrulama geliştirdim, PostgreSQL veritabanı üzerinde çalıştım ve yavaş sorguları optimize ettim.",
            "Müşterilerle doğrudan konuştum ve ihtiyaçlarını çalışan özelliklere dönüştürdüm."
          ]
        },
        {
          company: "Emakin",
          title: "Full Stack Developer Intern",
          date: "Tem 2025 – Ağu 2025",
          highlights: [
            "Emakin BPM üzerinde iş süreçlerini, XML yapılandırmaları ve HTML, CSS ve JavaScript ile yazılmış ekranlarıyla birlikte tasarladım, geliştirdim ve güncelledim.",
            ".NET Framework servislerini ve REST API’leri entegre ettim; veri ve raporlama için SQL sorguları yazdım.",
            "Binlerce kurumsal kullanıcının kullandığı, wiki.emakin.com üzerindeki AI chatbot Arbalet üzerinde .NET Core ve Vue.js ile çalıştım."
          ]
        },
        {
          company: "KOU Embedded Systems Lab",
          title: "Full Stack Developer, yarı zamanlı",
          date: "Mar 2024 – Nis 2025",
          highlights: [
            "KOU Mobile için API gateway’i geliştirdim: eski API’leri .NET 8 Web API servisleri olarak yeniden yazıp Docker üzerinde Kong API Gateway’in arkasına aldım; JWT kimlik doğrulama, rate limiting, TCP loglama ve Prometheus ile Grafana üzerinden izleme ekledim.",
            "30’dan fazla iç mikroserviste API kullanımını standart hale getirdim; bu, istek hatalarını yaklaşık %15 azalttı.",
            "Üniversite için ASP.NET Core MVC, MSSQL, React, Node.js ve PostgreSQL ile, REST API’ler ve veritabanı tasarımı dahil web uygulamaları geliştirdim."
          ]
        }
      ]
    },
    stack: {
      eyebrow: "Teknik yığın",
      title: "Güvenilir ürün ve servis tasarımı için seçilmiş araçlar.",
      intro: "Backend sistemleri, API’leri ve destekleyici arayüzleri tasarlamak, geliştirmek ve sürdürmek için kullandığım teknolojiler.",
      categories: [
        {
          name: "API & Backend Servisleri",
          description: "Servis sınırları, REST API’ler, backend iş akışları ve üretim ortamına yönelik servis mantığı.",
          items: ["Java", "Spring Boot", "Node.js", "Express", "ASP.NET Core", "FastAPI", "REST APIs"]
        },
        {
          name: "Frontend Arayüzleri",
          description: "Backend sistemleri, dashboard’lar ve ürün iş akışları etrafında React ve Vue arayüzleri.",
          items: ["React", "Vue.js", "TypeScript", "Vite", "Tailwind CSS"]
        },
        {
          name: "Veri & Önbellek",
          description: "İlişkisel veri modelleri, sorgu performansı, veri kalıcılığı ve hızlı erişim katmanları.",
          items: ["PostgreSQL", "MSSQL", "Redis"]
        },
        {
          name: "Mimari & Güvenlik",
          description: "Servis iletişimi, API gateway’ler, kimlik doğrulama ve erişim kontrolü.",
          items: ["Microservices", "RabbitMQ", "Kong API Gateway", "Spring Security", "JWT", "OAuth 2.0"]
        },
        {
          name: "Build, Test & İzleme",
          description: "Derleme, testler, CI, container’lar, API testleri ve servis izleme.",
          items: ["Maven", "JUnit", "GitHub Actions", "Docker", "Git", "Postman", "Prometheus", "Grafana"]
        },
        {
          name: "Yapay Zeka",
          description: "RAG ile müşteri verisini bulan chatbot’lar ve soruları SQL’e çevirerek cevaplayan bir asistan.",
          items: ["LLM", "RAG", "NL2SQL"]
        }
      ]
    },
    contact: {
      title: "Konuşalım.",
      description: "Özellikle bankacılık ve ödeme sistemleri alanındaki backend pozisyonlarına açığım.",
      footer: "Netlik, performans ve backend mühendisliği odağıyla tasarlandı ve geliştirildi."
    },
    notFound: {
      title: "404",
      headline: "Oops! Sayfa bulunamadı",
      description: "Görünüşe göre bu rota backend tarafında kayboldu.\nSeni tekrar doğru yola döndürelim.",
      button: "Ana Sayfaya Dön",
      technical: "GET /bilinmeyen-rota → 404 Not Found",
      traceTitle: "Rota İzleme",
      traceDescription: "İstek eşleşen bir rota bulamadı",
      traceRows: [
        ["GET", "/bilinmeyen-rota"],
        ["EŞLEŞME", "rota işleyicisi bulunamadı"],
        ["DÖNÜŞ", "404 Not Found"]
      ],
      flow: ["İstemci", "Router", "Fallback", "Ana Sayfa"]
    }
  }
} as const;

export type SiteContent = (typeof content)[Language];

export const links = {
  email: "mailto:kaantopcudev@gmail.com",
  emailLabel: "kaantopcudev@gmail.com",
  linkedin: "https://linkedin.com/in/kaantopcudev/",
  linkedinLabel: "linkedin.com/in/kaantopcudev/",
  github: "https://github.com/kaantpcc",
  githubLabel: "github.com/kaantpcc",
  cv: "/kaan_topcu_cv.pdf"
};
