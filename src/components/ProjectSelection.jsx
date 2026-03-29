import React, { useState } from 'react';
import { ChevronRight, Code2, MonitorPlay, Component, Database, Terminal, Star } from 'lucide-react';

const LANGUAGES = [
  { id: 'html', name: 'HTML', icon: <span style={{ color: '#E34F26', fontWeight: 'bold' }}>H5</span> },
  { id: 'css', name: 'CSS', icon: <span style={{ color: '#1572B6', fontWeight: 'bold' }}>#</span> },
  { id: 'js', name: 'JavaScript', icon: <span style={{ color: '#F7DF1E', fontWeight: 'bold' }}>JS</span> },
  { id: 'py', name: 'Python', icon: <span style={{ color: '#3776AB', fontWeight: 'bold' }}>PY</span> },
  { id: 'java', name: 'Java', icon: <span style={{ color: '#f89820', fontWeight: 'bold' }}>JV</span> },
  { id: 'cpp', name: 'C++', icon: <span style={{ color: '#00599C', fontWeight: 'bold' }}>C++</span> },
  { id: 'c', name: 'C', icon: <span style={{ color: '#A8B9CC', fontWeight: 'bold' }}>C</span> },
  { id: 'cs', name: 'C#', icon: <span style={{ color: '#239120', fontWeight: 'bold' }}>C#</span> },
  { id: 'go', name: 'Go', icon: <span style={{ color: '#00ADD8', fontWeight: 'bold' }}>GO</span> },
  { id: 'rust', name: 'Rust', icon: <span style={{ color: '#DEA584', fontWeight: 'bold' }}>RS</span> },
  { id: 'swift', name: 'Swift', icon: <span style={{ color: '#F05138', fontWeight: 'bold' }}>SW</span> },
  { id: 'kotlin', name: 'Kotlin', icon: <span style={{ color: '#7F52FF', fontWeight: 'bold' }}>KT</span> },
  { id: 'sql', name: 'SQL', icon: <span style={{ color: '#00758F', fontWeight: 'bold' }}>SQL</span> },
  { id: 'r', name: 'R', icon: <span style={{ color: '#276DC3', fontWeight: 'bold' }}>R</span> },
  { id: 'dsa', name: 'DSA', icon: <span style={{ color: '#FFD700', fontWeight: 'bold' }}>DSA</span> },
  { id: 'react', name: 'React', icon: <span style={{ color: '#61DAFB', fontWeight: 'bold' }}>RX</span> },
  { id: 'node', name: 'Node.js', icon: <span style={{ color: '#68A063', fontWeight: 'bold' }}>ND</span> },
  { id: 'ts', name: 'TypeScript', icon: <span style={{ color: '#3178C6', fontWeight: 'bold' }}>TS</span> },
  { id: 'php', name: 'PHP', icon: <span style={{ color: '#8892BF', fontWeight: 'bold' }}>PHP</span> },
  { id: 'ai', name: 'AI/ML', icon: <span style={{ color: '#FF6F00', fontWeight: 'bold' }}>AI</span> },
];

const LEVEL_CONFIG = {
  Beginner: {
    color: '#10B981',
    bg: 'rgba(16, 185, 129, 0.1)',
    border: 'rgba(16, 185, 129, 0.3)',
    icon: '🌱',
    desc: 'Perfect if you are completely new. No experience needed.',
  },
  Intermediate: {
    color: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.1)',
    border: 'rgba(245, 158, 11, 0.3)',
    icon: '⚡',
    desc: 'You know the basics and are ready to go deeper.',
  },
  Advanced: {
    color: '#EF4444',
    bg: 'rgba(239, 68, 68, 0.1)',
    border: 'rgba(239, 68, 68, 0.3)',
    icon: '🔥',
    desc: 'Complex real-world challenges. Test your limits.',
  },
};

const PROJECTS_BY_LANG = {
  html: {
    Beginner: [
      { id: 'h-b1', title: 'Personal Profile Page', desc: 'Build a simple webpage about yourself using headings, paragraphs, and images.', lang: 'html' },
      { id: 'h-b2', title: 'Recipe Website', desc: 'Create a recipe page with ordered lists, tables, and proper HTML structure.', lang: 'html' },
      { id: 'h-b3', title: 'Business Landing Page', desc: 'Design a company landing page using semantic HTML5 elements correctly.', lang: 'html' },
    ],
    Intermediate: [
      { id: 'h-i1', title: 'Multi-Page Portfolio', desc: 'Build a multi-page HTML website with correct internal linking between pages.', lang: 'html' },
      { id: 'h-i2', title: 'HTML Form with Validation', desc: 'Create a user registration form with all HTML5 input types and native validation.', lang: 'html' },
      { id: 'h-i3', title: 'Accessible Website', desc: 'Rebuild a page using full ARIA roles, semantic landmarks, and keyboard navigation.', lang: 'html' },
    ],
    Advanced: [
      { id: 'h-a1', title: 'HTML Email Template', desc: 'Build a pixel-perfect HTML email template using table-based layouts.', lang: 'html' },
      { id: 'h-a2', title: 'SVG Animation Page', desc: 'Create an interactive data visualization page entirely using inline SVG.', lang: 'html' },
      { id: 'h-a3', title: 'Progressive Web App Shell', desc: 'Build the HTML/manifest shell of a full installable PWA with a service worker.', lang: 'html' },
    ],
  },
  css: {
    Beginner: [
      { id: 'c-b1', title: 'Styled Profile Card', desc: 'Style a profile card using colors, fonts, borders, and basic box model.', lang: 'css' },
      { id: 'c-b2', title: 'Responsive Navigation Bar', desc: 'Build a horizontal navbar that collapses into a clean vertical layout on mobile.', lang: 'css' },
      { id: 'c-b3', title: 'Button Collection', desc: 'Design and animate 10 different button styles using CSS transitions and pseudo-classes.', lang: 'css' },
    ],
    Intermediate: [
      { id: 'c-i1', title: 'Glassmorphism UI Kit', desc: 'Build 5 polished UI components using backdrop-filter, transparency, and gradients.', lang: 'css' },
      { id: 'c-i2', title: 'CSS Grid Dashboard', desc: 'Create a full analytics dashboard layout using CSS Grid with no JavaScript.', lang: 'css' },
      { id: 'c-i3', title: 'Dark/Light Theme System', desc: 'Implement a full theme system using CSS custom properties and a class toggle.', lang: 'css' },
    ],
    Advanced: [
      { id: 'c-a1', title: 'Pure CSS 3D Card Flip', desc: 'Build a 3D flipping product card using CSS perspective and transform-style: preserve-3d.', lang: 'css' },
      { id: 'c-a2', title: 'CSS Loading Animation Pack', desc: 'Create 8 unique, smooth loading spinners and progress bars using @keyframes only.', lang: 'css' },
      { id: 'c-a3', title: 'Scroll-Driven Animation Page', desc: 'Build a landing page with entrance animations triggered by scroll using only CSS.', lang: 'css' },
    ],
  },
  js: {
    Beginner: [
      { id: 'js-b1', title: 'Interactive To-Do List', desc: 'Build a task manager that lets users add, complete, and delete tasks in the browser.', lang: 'js' },
      { id: 'js-b2', title: 'Digital Clock & Timer', desc: 'Create a live digital clock and a countdown timer using setInterval and the Date API.', lang: 'js' },
      { id: 'js-b3', title: 'Random Quote Generator', desc: 'Fetch and display random quotes from an API with a copy-to-clipboard button.', lang: 'js' },
    ],
    Intermediate: [
      { id: 'js-i1', title: 'Drag & Drop Kanban Board', desc: 'Build a Trello-style board using the HTML5 Drag and Drop API.', lang: 'js' },
      { id: 'js-i2', title: 'Live Search Filter', desc: 'Create an instant search interface that filters a list as the user types.', lang: 'js' },
      { id: 'js-i3', title: 'Local Storage Note App', desc: 'Build a note-taking app where notes persist in the browser using localStorage.', lang: 'js' },
    ],
    Advanced: [
      { id: 'js-a1', title: 'Real-Time Chat (WebSockets)', desc: 'Build a real-time multi-user chat application using the WebSocket API.', lang: 'js' },
      { id: 'js-a2', title: 'Custom Promise / Async Queue', desc: 'Implement your own Promise class from scratch and an async task queue.', lang: 'js' },
      { id: 'js-a3', title: 'Browser Game Engine', desc: 'Build a simple 2D game using the HTML5 Canvas API with a physics engine.', lang: 'js' },
    ],
  },
  py: {
    Beginner: [
      { id: 'py-b1', title: 'Number Guessing Game', desc: 'Build a simple console guessing game with feedback and limited attempts.', lang: 'py' },
      { id: 'py-b2', title: 'Temperature Converter', desc: 'Create a CLI tool to convert between Celsius, Fahrenheit, and Kelvin.', lang: 'py' },
      { id: 'py-b3', title: 'Shopping List Manager', desc: 'Build a list manager with add, remove, and display using lists and loops.', lang: 'py' },
    ],
    Intermediate: [
      { id: 'py-i1', title: 'File Organizer Script', desc: 'Write a script that scans a folder and auto-moves files by extension into subfolders.', lang: 'py' },
      { id: 'py-i2', title: 'Web Scraper with BeautifulSoup', desc: 'Build a scraper that extracts and saves article titles and links from a news website.', lang: 'py' },
      { id: 'py-i3', title: 'Student Grade Analyzer', desc: 'Build a data analyzer that reads a CSV of student grades and outputs statistics.', lang: 'py' },
    ],
    Advanced: [
      { id: 'py-a1', title: 'Flask REST API', desc: 'Build a complete REST API with Flask, SQLAlchemy, and JWT authentication.', lang: 'py' },
      { id: 'py-a2', title: 'AI Text Classifier', desc: 'Train a text classification model using scikit-learn on a real-world dataset.', lang: 'py' },
      { id: 'py-a3', title: 'Async Web Crawler', desc: 'Build a high-performance multi-threaded web crawler using asyncio and aiohttp.', lang: 'py' },
    ],
  },
  java: {
    Beginner: [
      { id: 'jv-b1', title: 'Basic Calculator', desc: 'Build a console calculator supporting +, -, *, / with proper error handling.', lang: 'java' },
      { id: 'jv-b2', title: 'Student Record System', desc: 'Create a class-based system to add, display, and search student records.', lang: 'java' },
      { id: 'jv-b3', title: 'ATM Simulator', desc: 'Simulate an ATM with balance check, deposit, and withdrawal using OOP.', lang: 'java' },
    ],
    Intermediate: [
      { id: 'jv-i1', title: 'Library Management System', desc: 'Build a full library system with book borrowing logic using Java Collections.', lang: 'java' },
      { id: 'jv-i2', title: 'Multi-threaded File Downloader', desc: 'Download multiple files in parallel using Java threads and ExecutorService.', lang: 'java' },
      { id: 'jv-i3', title: 'Inventory Management App', desc: 'Build a complete inventory manager with categories and stock alerts using OOP.', lang: 'java' },
    ],
    Advanced: [
      { id: 'jv-a1', title: 'Spring Boot REST API', desc: 'Build a production-ready REST API with Spring Boot, Hibernate, and MySQL.', lang: 'java' },
      { id: 'jv-a2', title: 'Chat Application with Sockets', desc: 'Build a multi-client TCP chat server and client using Java.net Sockets.', lang: 'java' },
      { id: 'jv-a3', title: 'Custom HashMap Implementation', desc: 'Implement a hash table with separate chaining collision resolution from scratch.', lang: 'java' },
    ],
  },
  cpp: {
    Beginner: [
      { id: 'cpp-b1', title: 'Linked List Implementation', desc: 'Build a singly linked list with insert, delete, and traversal from scratch.', lang: 'cpp' },
      { id: 'cpp-b2', title: 'Simple Bank System', desc: 'Create a class-based bank account system with OOP principles.', lang: 'cpp' },
      { id: 'cpp-b3', title: 'Matrix Calculator', desc: 'Build a matrix class with arithmetic operations using operator overloading.', lang: 'cpp' },
    ],
    Intermediate: [
      { id: 'cpp-i1', title: 'Snake Game (Terminal)', desc: 'Build the classic snake game running in the terminal using ncurses.', lang: 'cpp' },
      { id: 'cpp-i2', title: 'Custom Smart Pointer', desc: 'Implement a shared_ptr-style smart pointer with reference counting.', lang: 'cpp' },
      { id: 'cpp-i3', title: 'Compression Tool (RLE)', desc: 'Build a command-line text compression tool using Run-Length Encoding.', lang: 'cpp' },
    ],
    Advanced: [
      { id: 'cpp-a1', title: 'Mini Operating System Shell', desc: 'Build a Unix-like shell that supports piping, redirection, and background jobs.', lang: 'cpp' },
      { id: 'cpp-a2', title: 'Thread Pool Library', desc: 'Design and implement a reusable thread pool with a task queue from scratch.', lang: 'cpp' },
      { id: 'cpp-a3', title: 'Memory Allocator', desc: 'Implement a custom memory allocator using mmap and a free list.', lang: 'cpp' },
    ],
  },
  c: {
    Beginner: [
      { id: 'c-b1', title: 'Number Pattern Programs', desc: 'Print 10 different triangle and diamond patterns using nested loops.', lang: 'c' },
      { id: 'c-b2', title: 'String Manipulation Library', desc: 'Implement strlen, strcpy, and strrev without using standard library functions.', lang: 'c' },
      { id: 'c-b3', title: 'Simple Address Book', desc: 'Build a contact manager using structs, arrays, and file I/O.', lang: 'c' },
    ],
    Intermediate: [
      { id: 'c-i1', title: 'Stack & Queue with Pointers', desc: 'Implement a stack and queue using dynamic memory allocation and function pointers.', lang: 'c' },
      { id: 'c-i2', title: 'Mini Text Editor', desc: 'Build a terminal text editor with insert, delete, and save functionality using linked lists.', lang: 'c' },
      { id: 'c-i3', title: 'File Encryption Tool', desc: 'Write a Caesar cipher encryption tool that reads and writes binary files.', lang: 'c' },
    ],
    Advanced: [
      { id: 'c-a1', title: 'HTTP Server from Scratch', desc: 'Build a minimal HTTP/1.1 server using C sockets that serves static HTML files.', lang: 'c' },
      { id: 'c-a2', title: 'Shell Interpreter', desc: 'Build a basic Unix shell with fork, exec, and pipe system calls.', lang: 'c' },
      { id: 'c-a3', title: 'Custom Memory Manager', desc: 'Implement malloc and free using sbrk and a best-fit allocation strategy.', lang: 'c' },
    ],
  },
  cs: {
    Beginner: [
      { id: 'cs-b1', title: 'Student Grade Calculator', desc: 'Build a console app to enter marks and calculate GPA with letter grades.', lang: 'cs' },
      { id: 'cs-b2', title: 'Simple Library System', desc: 'Manage books using C# classes, lists, and LINQ queries.', lang: 'cs' },
      { id: 'cs-b3', title: 'Inventory Tracker', desc: 'Build a console item tracker with add, remove, and search using dictionaries.', lang: 'cs' },
    ],
    Intermediate: [
      { id: 'cs-i1', title: 'WinForms Calculator', desc: 'Build a functional GUI calculator using Windows Forms and event handlers.', lang: 'cs' },
      { id: 'cs-i2', title: 'File Manager App', desc: 'Build an app to list, copy, and delete files using System.IO.', lang: 'cs' },
      { id: 'cs-i3', title: 'RESTful API with ASP.NET', desc: 'Build a simple CRUD REST API using ASP.NET Core with Entity Framework.', lang: 'cs' },
    ],
    Advanced: [
      { id: 'cs-a1', title: 'Real-Time SignalR Chat', desc: 'Build a real-time chat app using ASP.NET Core SignalR and a JavaScript frontend.', lang: 'cs' },
      { id: 'cs-a2', title: 'Unity Game with Physics', desc: 'Create a simple 3D platformer in Unity using C# scripting and Rigidbody physics.', lang: 'cs' },
      { id: 'cs-a3', title: 'Microservices with Docker', desc: 'Split a .NET app into communication microservices and containerize with Docker Compose.', lang: 'cs' },
    ],
  },
  go: {
    Beginner: [
      { id: 'go-b1', title: 'CLI Task Manager', desc: 'Build a command-line to-do app with file persistence using Go flags.', lang: 'go' },
      { id: 'go-b2', title: 'File Word Counter', desc: 'Write a tool that reads a file and counts words, lines, and characters.', lang: 'go' },
      { id: 'go-b3', title: 'Simple HTTP Server', desc: 'Build a basic web server that responds to routes using the net/http package.', lang: 'go' },
    ],
    Intermediate: [
      { id: 'go-i1', title: 'Concurrent Web Scraper', desc: 'Build a multi-goroutine web scraper that collects data from 50+ pages simultaneously.', lang: 'go' },
      { id: 'go-i2', title: 'Redis-like Key-Value Store', desc: 'Build an in-memory key-value store with TTL expiry using maps and goroutines.', lang: 'go' },
      { id: 'go-i3', title: 'REST API with Gin', desc: 'Build a complete REST API using the Gin framework with middleware and JWT auth.', lang: 'go' },
    ],
    Advanced: [
      { id: 'go-a1', title: 'Distributed Job Queue', desc: 'Design a distributed task queue using Go channels, worker pools, and gRPC.', lang: 'go' },
      { id: 'go-a2', title: 'Custom Load Balancer', desc: 'Build a reverse proxy load balancer with round-robin and health checks.', lang: 'go' },
      { id: 'go-a3', title: 'Blockchain Node', desc: 'Implement a minimal proof-of-work blockchain with network peer discovery.', lang: 'go' },
    ],
  },
  rust: {
    Beginner: [
      { id: 'rs-b1', title: 'CLI Calculator', desc: 'Build a safe, error-handled arithmetic calculator using Rust ownership and match.', lang: 'rust' },
      { id: 'rs-b2', title: 'Number Guessing Game', desc: 'Implement the classic guessing game using Rust standard I/O and random crate.', lang: 'rust' },
      { id: 'rs-b3', title: 'File Read/Write Tool', desc: 'Build a text processor that reads, modifies, and writes files with error propagation.', lang: 'rust' },
    ],
    Intermediate: [
      { id: 'rs-i1', title: 'Custom Vec Implementation', desc: 'Build your own version of Vec<T> using raw pointers and unsafe Rust.', lang: 'rust' },
      { id: 'rs-i2', title: 'Multi-threaded TCP Server', desc: 'Build a TCP server handling multiple clients using threads and Arc<Mutex<>>.', lang: 'rust' },
      { id: 'rs-i3', title: 'CLI Markdown Parser', desc: 'Build a tool that converts Markdown files to HTML output using regex.', lang: 'rust' },
    ],
    Advanced: [
      { id: 'rs-a1', title: 'Async HTTP Client', desc: 'Build an async HTTP client library using Tokio and hyper from scratch.', lang: 'rust' },
      { id: 'rs-a2', title: 'WebAssembly Game', desc: 'Port a Rust logic game to the browser using wasm-bindgen.', lang: 'rust' },
      { id: 'rs-a3', title: 'Custom Memory Allocator', desc: 'Implement a global allocator using Rust GlobalAlloc trait and slab allocation.', lang: 'rust' },
    ],
  },
  swift: {
    Beginner: [
      { id: 'sw-b1', title: 'Tip Calculator App', desc: 'Build a simple iOS app to split and calculate restaurant tips with a clean UI.', lang: 'swift' },
      { id: 'sw-b2', title: 'Unit Converter', desc: 'Create an app that converts length, weight, and temperature between units.', lang: 'swift' },
      { id: 'sw-b3', title: 'Color Picker App', desc: 'Build an app using sliders to mix RGB colors and display the hex code live.', lang: 'swift' },
    ],
    Intermediate: [
      { id: 'sw-i1', title: 'To-Do App with CoreData', desc: 'Build a persistent to-do list that saves tasks locally using CoreData.', lang: 'swift' },
      { id: 'sw-i2', title: 'Weather App (API)', desc: 'Fetch and display live weather data from an API using URLSession and Codable.', lang: 'swift' },
      { id: 'sw-i3', title: 'News Reader App', desc: 'Build a newsfeed reader with categories using a UITableView and RSS feeds.', lang: 'swift' },
    ],
    Advanced: [
      { id: 'sw-a1', title: 'Chat App with Firebase', desc: 'Build a full real-time messaging app with Firebase Auth and Firestore.', lang: 'swift' },
      { id: 'sw-a2', title: 'Augmented Reality App', desc: 'Create an AR experience using ARKit that places 3D objects in the real world.', lang: 'swift' },
      { id: 'sw-a3', title: 'Custom SwiftUI Component Library', desc: 'Design and publish a reusable SwiftUI component library as a Swift Package.', lang: 'swift' },
    ],
  },
  kotlin: {
    Beginner: [
      { id: 'kt-b1', title: 'BMI Calculator App', desc: 'Build an Android app to calculate and display BMI with appropriate health feedback.', lang: 'kotlin' },
      { id: 'kt-b2', title: 'Dice Roller App', desc: 'Create an Android app that rolls dice and displays the result with an animation.', lang: 'kotlin' },
      { id: 'kt-b3', title: 'Basic Quiz App', desc: 'Build a 10-question multiple-choice quiz app with a score at the end.', lang: 'kotlin' },
    ],
    Intermediate: [
      { id: 'kt-i1', title: 'Room Database Note App', desc: 'Build a note-taking Android app with full CRUD operations using Room persistence library.', lang: 'kotlin' },
      { id: 'kt-i2', title: 'Retrofit REST Client', desc: 'Fetch and display movie data from a REST API using Retrofit and RecyclerView.', lang: 'kotlin' },
      { id: 'kt-i3', title: 'MVVM Todo App', desc: 'Rebuild a to-do app using the MVVM architecture, ViewModel, and LiveData.', lang: 'kotlin' },
    ],
    Advanced: [
      { id: 'kt-a1', title: 'Jetpack Compose Social Feed', desc: 'Build a scrollable social media feed using Jetpack Compose with state management.', lang: 'kotlin' },
      { id: 'kt-a2', title: 'Kotlin Coroutines Deep Dive', desc: 'Build a parallel API fetcher demonstrating async, await, and error handling with coroutines.', lang: 'kotlin' },
      { id: 'kt-a3', title: 'Offline-First News App', desc: 'Build an app with background sync, caching, and offline reading using WorkManager.', lang: 'kotlin' },
    ],
  },
  sql: {
    Beginner: [
      { id: 'sql-b1', title: 'School Database Design', desc: 'Design and create a school database with students, courses, and grades tables.', lang: 'sql' },
      { id: 'sql-b2', title: 'Product Inventory Queries', desc: 'Write 20 SELECT queries using WHERE, ORDER BY, GROUP BY, and HAVING clauses.', lang: 'sql' },
      { id: 'sql-b3', title: 'Employee Directory', desc: 'Create a normalized employee table and query monthly salaries and department totals.', lang: 'sql' },
    ],
    Intermediate: [
      { id: 'sql-i1', title: 'E-Commerce Data Model', desc: 'Design a full e-commerce schema and write queries for order history and revenue reports.', lang: 'sql' },
      { id: 'sql-i2', title: 'Multi-Join Report Builder', desc: 'Write advanced JOIN queries spanning 4+ tables to generate performance reports.', lang: 'sql' },
      { id: 'sql-i3', title: 'Stored Procedures & Triggers', desc: 'Write stored procedures and triggers to automate inventory and order validation logic.', lang: 'sql' },
    ],
    Advanced: [
      { id: 'sql-a1', title: 'Query Optimization Lab', desc: 'Analyze and optimize 10 slow queries using EXPLAIN plans and indexes.', lang: 'sql' },
      { id: 'sql-a2', title: 'Recursive CTE Problem Set', desc: 'Solve organizational hierarchy and graph traversal problems using recursive CTEs.', lang: 'sql' },
      { id: 'sql-a3', title: 'Window Functions Analytics', desc: 'Create full sales analytics reports using RANK, ROW_NUMBER, LAG, and LEAD.', lang: 'sql' },
    ],
  },
  r: {
    Beginner: [
      { id: 'r-b1', title: 'Basic Data Exploration', desc: 'Load a CSV dataset and use summary, head, and str to understand its structure.', lang: 'r' },
      { id: 'r-b2', title: 'ggplot2 Chart Collection', desc: 'Create 8 different chart types (bar, line, scatter, box) using ggplot2.', lang: 'r' },
      { id: 'r-b3', title: 'Student Performance Report', desc: 'Analyze a student dataset to find averages, distributions, and top performers.', lang: 'r' },
    ],
    Intermediate: [
      { id: 'r-i1', title: 'Linear Regression Model', desc: 'Build and evaluate a linear regression model to predict house prices.', lang: 'r' },
      { id: 'r-i2', title: 'Sentiment Analysis (Text)', desc: 'Perform sentiment analysis on Twitter data using the tidytext package.', lang: 'r' },
      { id: 'r-i3', title: 'COVID-19 Data Dashboard', desc: 'Build an interactive Shiny app that visualizes global COVID-19 trends.', lang: 'r' },
    ],
    Advanced: [
      { id: 'r-a1', title: 'Time Series Forecasting', desc: 'Forecast stock prices using ARIMA models and evaluate their accuracy.', lang: 'r' },
      { id: 'r-a2', title: 'Classification with Caret', desc: 'Train and compare Random Forest, SVM, and Logistic Regression models.', lang: 'r' },
      { id: 'r-a3', title: 'Genome Analysis Pipeline', desc: 'Process and visualize bioinformatics data using Bioconductor packages.', lang: 'r' },
    ],
  },
  dsa: {
    Beginner: [
      { id: 'dsa-b1', title: 'Array & String Problems', desc: 'Solve 10 array problems: Two Sum, Rotate Array, Find Max Subarray.', lang: 'dsa' },
      { id: 'dsa-b2', title: 'Linked List Fundamentals', desc: 'Implement Reverse Linked List, Detect Cycle, and Merge Two Sorted Lists.', lang: 'dsa' },
      { id: 'dsa-b3', title: 'Stack & Queue Problems', desc: 'Solve Valid Parentheses, Min Stack, and Implement Queue using Stacks.', lang: 'dsa' },
    ],
    Intermediate: [
      { id: 'dsa-i1', title: 'Binary Search Mastery', desc: 'Solve 8 Binary Search problems including Search in Rotated Array and First/Last Position.', lang: 'dsa' },
      { id: 'dsa-i2', title: 'Tree Traversal Pack', desc: 'Implement BFS, DFS, inorder, preorder, and postorder traversals on Binary Trees.', lang: 'dsa' },
      { id: 'dsa-i3', title: 'Dynamic Programming Basics', desc: 'Solve Fibonacci (bottom-up), Coin Change, 0/1 Knapsack, and Longest Common Subsequence.', lang: 'dsa' },
    ],
    Advanced: [
      { id: 'dsa-a1', title: 'Graph Algorithms Suite', desc: "Implement Dijkstra's, BFS, DFS, Topological Sort, and Union-Find on weighted graphs.", lang: 'dsa' },
      { id: 'dsa-a2', title: 'Advanced DP Problem Set', desc: 'Solve Matrix Chain Multiplication, Edit Distance, and Regex Matching using memoization.', lang: 'dsa' },
      { id: 'dsa-a3', title: 'Segment Tree & Fenwick Tree', desc: 'Build Segment and Binary Indexed Trees for range queries and point updates.', lang: 'dsa' },
    ],
  },
  react: {
    Beginner: [
      { id: 'rx-b1', title: 'Counter App with useState', desc: 'Build a counter with increment, decrement, and reset using useState.', lang: 'react' },
      { id: 'rx-b2', title: 'User Profile Card', desc: 'Build a reusable Profile Card component that accepts props for name, bio, and avatar.', lang: 'react' },
      { id: 'rx-b3', title: 'Weather App (API)', desc: 'Fetch weather data from an API using useEffect and display it in a styled UI.', lang: 'react' },
    ],
    Intermediate: [
      { id: 'rx-i1', title: 'Shopping Cart with Context', desc: 'Build a full shopping cart using React Context API for global state.', lang: 'react' },
      { id: 'rx-i2', title: 'Custom useFetch Hook', desc: 'Build a reusable useFetch custom hook with loading and error states.', lang: 'react' },
      { id: 'rx-i3', title: 'Multi-Step Form Wizard', desc: 'Create a 4-step form with validation, progress indicators, and state persistence.', lang: 'react' },
    ],
    Advanced: [
      { id: 'rx-a1', title: 'Real-Time Dashboard', desc: 'Build a live analytics dashboard with virtualized lists and memoized components.', lang: 'react' },
      { id: 'rx-a2', title: 'React Query Data Layer', desc: 'Implement server state management using React Query with optimistic updates.', lang: 'react' },
      { id: 'rx-a3', title: 'Component Library (Storybook)', desc: 'Design and document a reusable component library with Storybook integration.', lang: 'react' },
    ],
  },
  node: {
    Beginner: [
      { id: 'nd-b1', title: 'Express Hello World API', desc: 'Build your first Express.js server with multiple GET routes and JSON responses.', lang: 'node' },
      { id: 'nd-b2', title: 'File System CRUD', desc: 'Build a tool that reads, writes, updates, and deletes files using Node.js fs module.', lang: 'node' },
      { id: 'nd-b3', title: 'CLI Number Processor', desc: 'Build a command-line tool that reads a file of numbers and outputs statistics.', lang: 'node' },
    ],
    Intermediate: [
      { id: 'nd-i1', title: 'REST API with MongoDB', desc: 'Build a complete CRUD REST API using Express.js and Mongoose ODM.', lang: 'node' },
      { id: 'nd-i2', title: 'User Auth with JWT', desc: 'Implement full registration/login with bcrypt password hashing and JWT tokens.', lang: 'node' },
      { id: 'nd-i3', title: 'Real-Time Chat with Socket.io', desc: 'Build a multi-room chat server using Socket.io events and namespaces.', lang: 'node' },
    ],
    Advanced: [
      { id: 'nd-a1', title: 'Microservices with gRPC', desc: 'Split a Node.js monolith into communicating microservices using gRPC.', lang: 'node' },
      { id: 'nd-a2', title: 'GraphQL API Server', desc: 'Build a GraphQL API with mutations, queries, and DataLoader for N+1 optimization.', lang: 'node' },
      { id: 'nd-a3', title: 'Background Job Processor', desc: 'Implement a priority job queue with retry logic using Bull and Redis.', lang: 'node' },
    ],
  },
  ts: {
    Beginner: [
      { id: 'ts-b1', title: 'Typed To-Do App', desc: 'Rebuild a to-do app showing the power of TypeScript interfaces and type safety.', lang: 'ts' },
      { id: 'ts-b2', title: 'Generic Data Fetcher', desc: 'Build a type-safe API fetching function using TypeScript Generics.', lang: 'ts' },
      { id: 'ts-b3', title: 'Form Validator Library', desc: 'Build a strongly typed form validation library using types and interfaces.', lang: 'ts' },
    ],
    Intermediate: [
      { id: 'ts-i1', title: 'Type-Safe REST API', desc: 'Build a full Express/TypeScript REST API with typed request and response objects.', lang: 'ts' },
      { id: 'ts-i2', title: 'Custom Decorators', desc: 'Implement TypeScript decorators for logging, caching, and role-based access control.', lang: 'ts' },
      { id: 'ts-i3', title: 'Typed State Machine', desc: 'Build a strictly typed finite state machine using discriminated unions.', lang: 'ts' },
    ],
    Advanced: [
      { id: 'ts-a1', title: 'DSL with Template Literal Types', desc: 'Build a compile-time validated SQL query builder using TypeScript template literal types.', lang: 'ts' },
      { id: 'ts-a2', title: 'Conditional Type Wizard', desc: 'Implement advanced inference problems using infer, conditional types, and mapped types.', lang: 'ts' },
      { id: 'ts-a3', title: 'Full-Stack T3 App', desc: 'Build a type-safe full-stack app using the T3 Stack (Next.js, tRPC, Prisma, TypeScript).', lang: 'ts' },
    ],
  },
  php: {
    Beginner: [
      { id: 'php-b1', title: 'Contact Form with Mail', desc: 'Build a simple HTML contact form that sends emails using PHP mail function.', lang: 'php' },
      { id: 'php-b2', title: 'User Login with Sessions', desc: 'Build a basic login/logout system using PHP sessions and flat file storage.', lang: 'php' },
      { id: 'php-b3', title: 'Dynamic HTML Page Generator', desc: 'Create a PHP script that reads a config array and generates a full webpage dynamically.', lang: 'php' },
    ],
    Intermediate: [
      { id: 'php-i1', title: 'Blog CMS with MySQL', desc: 'Build a full blog system with admin login, post CRUD, and MySQL using PDO.', lang: 'php' },
      { id: 'php-i2', title: 'REST API with Slim', desc: 'Build a lightweight REST API using the Slim PHP framework with middleware.', lang: 'php' },
      { id: 'php-i3', title: 'Image Upload & Resize Tool', desc: 'Build a server-side image uploader with validation and thumbnail generation using GD.', lang: 'php' },
    ],
    Advanced: [
      { id: 'php-a1', title: 'Laravel E-Commerce', desc: 'Build a full e-commerce store using Laravel with Eloquent ORM and Blade templates.', lang: 'php' },
      { id: 'php-a2', title: 'Custom MVC Framework', desc: 'Build your own MVC routing framework from scratch in vanilla PHP.', lang: 'php' },
      { id: 'php-a3', title: 'Real-Time Notifications', desc: 'Implement server-sent events for real-time notifications in a PHP/MySQL app.', lang: 'php' },
    ],
  },
  ai: {
    Beginner: [
      { id: 'ai-b1', title: 'Chatbot with OpenAI API', desc: 'Build a simple question-answering chatbot using the OpenAI Chat Completions API.', lang: 'ai' },
      { id: 'ai-b2', title: 'Image Classifier (TensorFlow)', desc: 'Train a simple image classifier on the MNIST handwriting dataset using Keras.', lang: 'ai' },
      { id: 'ai-b3', title: 'Data Analysis with Pandas', desc: 'Load a real dataset and answer 10 business questions using Pandas groupby and aggregation.', lang: 'ai' },
    ],
    Intermediate: [
      { id: 'ai-i1', title: 'RAG Document Q&A System', desc: 'Build a Retrieval Augmented Generation system that answers questions from your PDFs.', lang: 'ai' },
      { id: 'ai-i2', title: 'Sentiment Analysis API', desc: 'Train a BERT-based model and deploy it as a REST API with FastAPI.', lang: 'ai' },
      { id: 'ai-i3', title: 'AI Recommendation Engine', desc: 'Build a collaborative filtering movie recommendation system using matrix factorization.', lang: 'ai' },
    ],
    Advanced: [
      { id: 'ai-a1', title: 'Fine-Tune a Small LLM', desc: 'Fine-tune GPT-2 on a custom dataset using the Hugging Face Trainer API.', lang: 'ai' },
      { id: 'ai-a2', title: 'Autonomous AI Agent', desc: 'Build a LangChain-powered agent that can search the web, write code, and execute tools.', lang: 'ai' },
      { id: 'ai-a3', title: 'Computer Vision Pipeline', desc: 'Build an end-to-end object detection system using YOLO and deploy it with FastAPI.', lang: 'ai' },
    ],
  },
};

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const ProjectSelection = ({ onSelectProject }) => {
  const [selectedLang, setSelectedLang] = useState('js');

  const langName = LANGUAGES.find(l => l.id === selectedLang)?.name || selectedLang;
  const projectsByLevel = PROJECTS_BY_LANG[selectedLang] || {};

  return (
    <div className="container" style={{ padding: '80px 0' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Select your <span className="text-gradient">practice track</span></h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px' }}>
          Real learning happens when you build. Choose a language, then pick a project that matches your current level.
        </p>
      </div>

      {/* Language Selector */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '60px', maxWidth: '1100px', margin: '0 auto 60px auto' }}>
        {LANGUAGES.map(lang => (
          <button
            key={lang.id}
            onClick={() => setSelectedLang(lang.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '10px 22px', borderRadius: '12px',
              background: selectedLang === lang.id ? 'var(--color-primary-transparent)' : 'var(--color-bg-glass)',
              border: `1px solid ${selectedLang === lang.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
              color: 'white', cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: selectedLang === lang.id ? '0 0 20px rgba(6,182,212, 0.3)' : 'none',
            }}
          >
            {lang.icon}
            <span style={{ fontWeight: selectedLang === lang.id ? '600' : '400', fontSize: '14px' }}>{lang.name}</span>
          </button>
        ))}
      </div>

      {/* Tier Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        {LEVELS.map(level => {
          const config = LEVEL_CONFIG[level];
          const projects = projectsByLevel[level] || [];

          return (
            <div key={level}>
              {/* Level Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', paddingBottom: '16px', borderBottom: `2px solid ${config.border}` }}>
                <span style={{ fontSize: '28px' }}>{config.icon}</span>
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: '700', color: config.color, margin: 0 }}>{level}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', margin: 0, marginTop: '4px' }}>{config.desc}</p>
                </div>
              </div>

              {/* Project Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                {projects.map(project => (
                  <div
                    key={project.id}
                    className="glass-panel"
                    style={{
                      padding: '28px',
                      borderRadius: '16px',
                      border: `1px solid ${config.border}`,
                      background: config.bg,
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.2s',
                    }}
                    onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${config.border}`; }}
                    onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span style={{ fontSize: '12px', padding: '4px 12px', background: config.bg, color: config.color, borderRadius: '99px', border: `1px solid ${config.border}`, fontWeight: 'bold', letterSpacing: '0.5px' }}>{level}</span>
                      <Code2 size={18} color={config.color} />
                    </div>
                    <h3 style={{ fontSize: '18px', marginBottom: '10px', fontWeight: '600', color: 'white' }}>{project.title}</h3>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: '1.6', flex: 1 }}>
                      {project.desc}
                    </p>
                    <button
                      className="btn glass-button"
                      onClick={() => onSelectProject({ ...project, lang: selectedLang, title: project.title })}
                      style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', padding: '12px 20px', borderColor: config.border }}
                    >
                      Start with AI Mentor <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectSelection;
