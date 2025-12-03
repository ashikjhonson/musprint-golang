export const roadmapData = {
  title: "30-Day Golang Learning Plan",
  subtitle: "Dec 3 → Jan 3",
  // outcome: "Golang with hands-on projects and strong fundamentals.",
  weeks: [
    {
      id: 1,
      title: "WEEK 1 — Go Foundations",
      dates: "Dec 3–Dec 9",
      goal: "Learn syntax, tooling, and write small programs.",
      days: [
        {
          day: 1,
          date: "Dec 3",
          title: "Setup & Hello World",
          tasks: [
            "Install Go, set up workspace (Go modules, GOPATH)",
            "Learn go run, go build, go fmt, go mod init",
          ],
          pow: '"Hello Go" program + explain folder structure',
          dailyLog: "#1"
        },
        {
          day: 2,
          date: "Dec 4",
          title: "Basic Syntax",
          tasks: [
            "Basic syntax: variables, constants, functions, loops, conditionals",
            "Write 10 small functions",
          ],
          pow: "CLI calculator program",
          dailyLog: "#2"
        },
        {
          day: 3,
          date: "Dec 5",
          title: "Data Structures",
          tasks: [
            "Arrays, slices, maps — internal mechanics",
            "Slice capacity, append behavior",
          ],
          pow: "CRUD operations on slice/map",
          dailyLog: "#3"
        },
        {
          day: 4,
          date: "Dec 6",
          title: "Structs & Methods",
          tasks: [
            "Structs, methods, nested structs",
            "Pointer receivers vs value receivers",
          ],
          pow: "Define a User struct and methods",
          dailyLog: "#4"
        },
        {
          day: 5,
          date: "Dec 7",
          title: "Interfaces",
          tasks: [
            "Interfaces (duck typing), polymorphism",
            "Empty interface, type assertions",
          ],
          pow: "Interface-based shape area calculator",
          dailyLog: "#5"
        },
        {
          day: 6,
          date: "Dec 8",
          title: "Error Handling",
          tasks: [
            "Error handling, custom error types",
            "errors vs fmt.Errorf",
          ],
          pow: "Build a mini login validator returning typed errors",
          dailyLog: "#6"
        },
        {
          day: 7,
          date: "Dec 9",
          title: "Weekly Review",
          tasks: [
            "Revise the entire week",
            "Build a Mini Project: CLI Contact Manager (CRUD)",
          ],
          pow: "CLI Contact Manager (CRUD)",
          dailyLog: "#7",
          isReview: true
        }
      ]
    },
    {
      id: 2,
      title: "WEEK 2 — Intermediate Go + Concurrency",
      dates: "Dec 10–Dec 16",
      goal: "Understand Go's power — concurrency and packages.",
      days: [
        {
          day: 8,
          date: "Dec 10",
          title: "Packages & Modules",
          tasks: [
            "Packages, exporting, modules, dependency management",
          ],
          pow: "Create your own module + import it",
          dailyLog: "#8"
        },
        {
          day: 9,
          date: "Dec 11",
          title: "File Handling",
          tasks: [
            "File handling (os, bufio, ioutil)",
          ],
          pow: "Build a log writer that appends data",
          dailyLog: "#9"
        },
        {
          day: 10,
          date: "Dec 12",
          title: "JSON Operations",
          tasks: [
            "JSON encoding/decoding",
            "omitempty, struct tags",
          ],
          pow: "Convert API-like JSON to struct",
          dailyLog: "#10"
        },
        {
          day: 11,
          date: "Dec 13",
          title: "Goroutines",
          tasks: [
            "Goroutines: how they work internally",
          ],
          pow: "Run 50 goroutines printing id",
          dailyLog: "#11"
        },
        {
          day: 12,
          date: "Dec 14",
          title: "Channels",
          tasks: [
            "Channels — unbuffered, buffered",
            "Directional channels",
          ],
          pow: "Worker pool with channels",
          dailyLog: "#12"
        },
        {
          day: 13,
          date: "Dec 15",
          title: "Advanced Channels",
          tasks: [
            "select, timeouts, ticker",
          ],
          pow: "Build a real-time event simulator using ticker",
          dailyLog: "#13"
        },
        {
          day: 14,
          date: "Dec 16",
          title: "Weekly Review",
          tasks: [
            "Concurrency recap",
            "Mini Project: Build a Concurrent Web Crawler (goroutines + channels)",
          ],
          pow: "Concurrent Web Crawler",
          dailyLog: "#14",
          isReview: true
        }
      ]
    },
    {
      id: 3,
      title: "WEEK 3 — Advanced Go + Real Applications",
      dates: "Dec 17–Dec 23",
      goal: "Learn testing, generics, networking, and OOP-like design patterns.",
      days: [
        {
          day: 15,
          date: "Dec 17",
          title: "Generics",
          tasks: [
            "Generics: type parameters, constraints",
          ],
          pow: "Generic Stack/Queue",
          dailyLog: "#15"
        },
        {
          day: 16,
          date: "Dec 18",
          title: "Advanced Error Handling",
          tasks: [
            "Errors with wrapping, panic/recover",
          ],
          pow: "Write a safe function wrapper using recover",
          dailyLog: "#16"
        },
        {
          day: 17,
          date: "Dec 19",
          title: "Testing",
          tasks: [
            "Go Testing: testing package",
            "Benchmarks, examples",
          ],
          pow: "Write tests for your generic stack",
          dailyLog: "#17"
        },
        {
          day: 18,
          date: "Dec 20",
          title: "HTTP Basics",
          tasks: [
            "HTTP basics: net/http, handlers",
          ],
          pow: "Create a local HTTP server with custom routes",
          dailyLog: "#18"
        },
        {
          day: 19,
          date: "Dec 21",
          title: "REST API",
          tasks: [
            "REST API: routers, middleware, JSON response",
          ],
          pow: "Build a Books API",
          dailyLog: "#19"
        },
        {
          day: 20,
          date: "Dec 22",
          title: "Database Integration",
          tasks: [
            "Database: connect Go to PostgreSQL or MySQL",
            "CRUD operations, prepared statements",
          ],
          pow: "Extend Books API with DB",
          dailyLog: "#20"
        },
        {
          day: 21,
          date: "Dec 23",
          title: "Weekly Review",
          tasks: [
            "Create a Full CRUD REST API with DB",
            "Deploy locally using docker-compose",
          ],
          pow: "Full CRUD REST API with DB",
          dailyLog: "#21",
          isReview: true
        }
      ]
    },
    {
      id: 4,
      title: "WEEK 4 — Production Go, Cloud, and Final Project",
      dates: "Dec 24–Jan 3",
      goal: "Write clean production-grade Go + final advanced project.",
      days: [
        {
          day: 22,
          date: "Dec 24",
          title: "Clean Architecture",
          tasks: [
            "Clean Architecture, folder structure",
            "cmd/, internal/, pkg/",
          ],
          pow: "Refactor Books API to clean architecture",
          dailyLog: "#22"
        },
        {
          day: 23,
          date: "Dec 25",
          title: "Logging & Config",
          tasks: [
            "Logging: zerolog/logrus",
            "Config management: env + Viper",
          ],
          pow: "Add custom logger & config loader",
          dailyLog: "#23"
        },
        {
          day: 24,
          date: "Dec 26",
          title: "Production Routines",
          tasks: [
            "Go Routines in Production",
            "Context API, cancellation, deadlines",
          ],
          pow: "Add graceful shutdown to API",
          dailyLog: "#24"
        },
        {
          day: 25,
          date: "Dec 27",
          title: "Microservices",
          tasks: [
            "Go Microservices basics",
            "Event-driven design",
          ],
          pow: "Simple microservice sending events via channels/HTTP",
          dailyLog: "#25"
        },
        {
          day: 26,
          date: "Dec 28",
          title: "Performance Tuning",
          tasks: [
            "Advanced performance tuning",
            "Memory escape analysis",
            "pprof, race detector",
          ],
          pow: "Optimize API to remove data races",
          dailyLog: "#26"
        },
        {
          day: 27,
          date: "Dec 29",
          title: "Docker",
          tasks: [
            "Dockerizing Go apps",
            "Multi-stage builds",
          ],
          pow: "Build a Docker image under 20MB",
          dailyLog: "#27"
        },
        {
          day: 28,
          date: "Dec 30",
          title: "Cloud Deployment",
          tasks: [
            "Cloud deployment: Render/Fly.io/DigitalOcean",
          ],
          pow: "Deploy mini API to cloud",
          dailyLog: "#28"
        },
        {
          day: 29,
          date: "Dec 31",
          title: "Final Project",
          tasks: [
            "Build a full Production-grade Golang Project",
            "Options: URL Shortener, Task Manager API, Real-time chat server, Portfolio backend, Concurrency-driven job scheduler",
            "Implement everything learned",
          ],
          pow: "Production-grade Golang Project",
          dailyLog: "#29",
          isReview: true
        },
        {
          day: 30,
          date: "Jan 3",
          title: "Polish & Showcase",
          tasks: [
            "Weekly Reflection #4",
            "Final Polishing of Project",
            "Prepare: 3-minute transformation video",
          ],
          pow: "Complete transformation showcase",
          dailyLog: "#30",
          isReview: true
        }
      ]
    }
  ]
};

