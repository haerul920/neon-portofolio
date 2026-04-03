export const posts = [
  {
    slug: "future-of-web-development-2025",
    title: "The Future of Web Development: What to Expect in 2025",
    excerpt:
      "Exploring the latest trends in frontend frameworks, AI integration, and the evolution of web standards.",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwYmxvZ3xlbnwxfHx8fDE3NjM5NzMyMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "Nov 28, 2025",
    author: "Haerul",
    category: "Tech",
    color: "cyan",
    content: `
      <p>The landscape of web development is constantly evolving, and 2025 is shaping up to be a pivotal year. As we move forward, several key trends are emerging that will define how we build and interact with the web.</p>
      
      <h3>1. AI-Driven Development</h3>
      <p>Artificial Intelligence is no longer just a buzzword; it's becoming an integral part of the development workflow. From intelligent code completion to automated testing and deployment, AI tools are helping developers work faster and more efficiently.</p>
      
      <h3>2. The Rise of Server Components</h3>
      <p>React Server Components (RSC) are changing the game by allowing developers to render components on the server, reducing the amount of JavaScript sent to the client. This leads to faster load times and better performance, especially on mobile devices.</p>
      
      <h3>3. WebAssembly (Wasm) Everywhere</h3>
      <p>WebAssembly is expanding beyond niche use cases. We're seeing more applications leveraging Wasm for high-performance tasks like image processing, video editing, and even running full operating systems in the browser.</p>
      
      <h3>4. Enhanced Privacy and Security</h3>
      <p>With growing concerns about data privacy, web standards are evolving to prioritize user security. Expect to see stricter browser policies and new APIs designed to protect user data without compromising functionality.</p>
      
      <p>As developers, staying ahead of these trends is crucial. The future of web development is exciting, and the possibilities are endless.</p>
    `,
  },
  {
    slug: "mastering-react-server-components",
    title: "Mastering React Server Components",
    excerpt:
      "A deep dive into RSCs, how they work, and why they are changing the way we build Next.js applications.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFjdCUyMGpzfGVufDF8fHx8MTc2Mzk3ODUxN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    date: "Nov 15, 2025",
    author: "Haerul",
    category: "Development",
    color: "purple",
    content: `
      <p>React Server Components (RSC) represent a paradigm shift in how we build React applications. By allowing components to render exclusively on the server, we can significantly reduce the bundle size and improve initial page load performance.</p>
      
      <h3>What are Server Components?</h3>
      <p>Server Components are a new type of component that fetches data and renders on the server. Unlike traditional Server-Side Rendering (SSR), which hydrates the entire page on the client, RSCs send a serialized format to the client, which React then merges into the existing tree.</p>
      
      <h3>Benefits of RSC</h3>
      <ul>
        <li><strong>Zero Bundle Size:</strong> Dependencies used in Server Components are not included in the client bundle.</li>
        <li><strong>Direct Backend Access:</strong> You can access your database or file system directly from your components.</li>
        <li><strong>Automatic Code Splitting:</strong> Client components imported by Server Components are automatically code-split.</li>
      </ul>
      
      <p>Mastering RSC is essential for modern Next.js development. It allows for a hybrid approach where you can mix server and client components to get the best of both worlds.</p>
    `,
  },
  {
    slug: "building-scalable-systems-nodejs",
    title: "Building Scalable Systems with Node.js",
    excerpt:
      "Best practices for designing and implementing high-performance backend services using Node.js.",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub2RlanN8ZW58MXx8fHwxNzY0MDE2NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "Oct 30, 2025",
    author: "Haerul",
    category: "Backend",
    color: "cyan",
    content: `
      <p>Node.js is a powerful runtime for building scalable network applications. Its event-driven, non-blocking I/O model makes it lightweight and efficient, perfect for data-intensive real-time applications that run across distributed devices.</p>
      
      <h3>Key Principles for Scalability</h3>
      
      <h4>1. Microservices Architecture</h4>
      <p>Breaking down your application into smaller, independent services allows for easier scaling and maintenance. Each service can be developed, deployed, and scaled independently.</p>
      
      <h4>2. Caching Strategies</h4>
      <p>Implementing effective caching (e.g., using Redis) can drastically reduce database load and improve response times. Cache frequently accessed data to serve requests faster.</p>
      
      <h4>3. Load Balancing</h4>
      <p>Distributing incoming network traffic across multiple servers ensures that no single server bears too much load. This improves responsiveness and increases availability of applications.</p>
      
      <h4>4. Asynchronous Processing</h4>
      <p>Offload heavy computations or long-running tasks to background workers or message queues (like RabbitMQ or Kafka) to keep the main event loop free.</p>
      
      <p>By following these best practices, you can build Node.js systems that are robust, performant, and ready to scale with your user base.</p>
    `,
  },
];
