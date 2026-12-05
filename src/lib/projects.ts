export type Project = {
  id: string;
  title: string;
  year?: number;
  category: string;
  shortDescription: string;
  image?: string;

  longDescription: string;
  technologies: string[];
  role?: string; // 担当した役割
  githubLink?: string;
  demoLink?: string;
  features?: string[];
};

const projects: Project[] = [
  {
    id: 'nanami',
    title: 'Nanami',
    category: 'Microkernel-based OS',
    shortDescription: 'User-level operating system built on the A9N Microkernel',
    longDescription: `
Nanami is an experimental operating system written primarily in Rust and built on the A9N Microkernel.
Device drivers, filesystems, networking, and the Honoka desktop run in user space.

It also provides Linux and FreeBSD compatibility through its Alter subsystems, including support for running a Debian Xfce desktop.

<figure>
  <img src="/images/projects/nanami-screenshot.png" alt="Nanami running Debian Xfce through Alter/Linux" />
  <figcaption>Debian trixie running on Alter/Linux, a user-level Linux compatibility layer.</figcaption>
</figure>
    `,
    image: '/images/projects/nanami.png',
    technologies: ['Rust', 'A9N Microkernel'],
    githubLink: 'https://github.com/horizon2038/Nanami',
    demoLink: 'https://a9n-project.org/projects/nanami',
    features: [
      'User-space Drivers and OS Services',
      'Honoka Desktop',
      'Linux and FreeBSD Compatibility',
    ],
  },
  {
    id: 'a9n-types-abi',
    title: 'a9n-types / a9n-abi',
    category: 'Rust Libraries',
    shortDescription: 'Shared types and ABI definitions for the A9N Microkernel',
    longDescription: `
Two Rust crates define the shared data types and kernel interface used throughout the A9N Microkernel ecosystem.

[a9n-types](https://github.com/horizon2038/a9n-types) provides architecture-independent definitions for capabilities, messages, errors, and data structures shared by the kernel and user-level components.

[a9n-abi](https://github.com/horizon2038/a9n-abi) defines kernel call numbers, capability operations, message register layouts, and low-level calling conventions.

Both crates support \`no_std\` environments.

See the project pages for [a9n-types](https://a9n-project.org/projects/a9n-types) and [a9n-abi](https://a9n-project.org/projects/a9n-abi).
    `,
    technologies: ['Rust', 'no_std'],
    githubLink: 'https://github.com/horizon2038/a9n-abi',
    demoLink: 'https://a9n-project.org/projects/a9n-abi',
    features: [
      'Architecture-independent Shared Types',
      'Kernel and Capability Call Definitions',
      'no_std Support',
    ],
  },
  {
    id: 'glsl-viewer',
    title: 'GLSL Viewer',
    category: 'Shader Viewer',
    shortDescription: 'Cross-platform GLSL fragment shader viewer with live reloading',
    longDescription: `
GLSL Viewer is a cross-platform fragment shader viewer written in Rust using OpenGL.
It watches shader files and recompiles them whenever they are saved, keeping the last successfully compiled shader running if a compilation fails.

It supports standard GLSL fragment shaders and Shadertoy-style \`mainImage\` functions, with time, resolution, frame, and mouse uniforms for interactive visuals.
    `,
    technologies: ['Rust', 'GLSL', 'OpenGL', 'glium'],
    githubLink: 'https://github.com/horizon2038/glsl-viewer',
    features: [
      'Automatic Shader Reloading',
      'Shadertoy-style Shader Support',
      'Time and Mouse Uniforms',
      'Configurable Window Size and Frame Rate',
    ],
  },
  {
    id: 'vjay',
    title: 'VJAY',
    category: 'VJ Application',
    shortDescription: 'Node-based VJ application for live visual performances',
    longDescription: `
VJAY is a node-based VJ application built with Rust, GPUI, and WebGPU through wgpu.
It lets users create visual patches with live node previews, build custom performance controls, and route multiple video outputs.

The project is developed in the [keio-imas organization](https://github.com/keio-imas/vjay).
    `,
    image: '/images/projects/vjay.png',
    technologies: ['Rust', 'GPUI', 'WebGPU', 'wgpu'],
    githubLink: 'https://github.com/keio-imas/vjay',
    features: [
      'Node-based Visual Patches',
      'Live Node Previews',
      'Custom Performance Controls',
      'Multiple Video Outputs',
    ],
  },
  {
    id: 'spencer',
    title: 'SPENCER',
    category: 'OS Development Kit',
    shortDescription: 'OS Development Kit for A9N Microkernel',
    longDescription: `
SPENCER (System Provisioning Engine for Nun Components & Embedded Runtime) is a toolkit for building an OS on top of the A9N Microkernel.
It allows for the easy creation of software that can run on bare metal.

<iframe width="560" height="315" src="https://www.youtube.com/embed/PWWniI1d8qU?si=s81_fMDCCSKNAJx_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

    `,
    image: '/images/projects/spencer.png',
    technologies: ['Rust'],
    githubLink: 'https://github.com/horizon2038/spencer',
    demoLink: 'https://a9n-project.org/projects/spencer',
    features: [
      'OS Development Kit',
      'Build System',
    ],
  },
  {
    id: 'j1t',
    title: 'J1T',
    category: 'AArch64 J1T Compiler',
    shortDescription: 'JIT (Just-In-Time) Compiler with AArch64 Backend',
    longDescription: `
J1T is a Just-In-Time (JIT) compiler featuring an AArch64 backend.

<figure width="560" height="315" style="text-align: center;">
  <iframe width="560" height="315" src="https://www.youtube.com/embed/J2xT1mo5i3Q?si=TRyKV5JTuao5iTfA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  <figcaption>J1T executing a mandelbrot set calculation.</figcaption>
</figure>
    `,
    image: '/images/projects/j1t.png',
    technologies: ['C++23', 'AArch64 Assembly'],
    githubLink: 'https://github.com/horizon2038/j1t',
    features: [
      'Just-In-Time Compilation',
    ],
  },
  {
    id: 'project-horizon',
    title: 'Kernel of Horizon',
    year: 2025,
    category: 'Portfolio',
    shortDescription: 'horizon2k38.com',
    longDescription: `
This is my personal portfolio website, built with Next.js and Tailwind CSS, and deployed on Cloudflare Pages.
    `,
    image: '/images/projects/horizon2k38-com.png',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MDX', 'Cloudflare Pages'],
    role: 'Frontend Development, UI/UX Design',
    githubLink: 'https://github.com/horizon2038/horizon2k38.com', // 実際のURLに置き換えてください
    demoLink: 'https://horizon2k38.com',
    features: [
      'Static Site Generation (SSG)',
      'Responsive Design with Tailwind CSS',
      'Markdown-based Blog with Syntax Highlighting',
      'Pagination and Tagging System',
      'Custom Design Tokens',
    ],
  },
  {
    id: 'a9n-microkernel',
    title: 'A9N Microkernel',
    category: 'Capability-based Microkernel',
    shortDescription: '3rd-generation Capability-based Microkernel',
    longDescription: `
A9N is a capability-based microkernel, primarily implemented in C++20. It features a highly portable Hardware Abstraction Layer (HAL) and leverages the object-capability model to ensure strong security.

The kernel also achieves exceptionally high performance in inter-process communication (IPC).
Achieved world-leading IPC performance in cross-domain round-trip IPC benchmarks (590 cycles: Intel N150@3.6GHz).

## Acknowledgments

This project was supported by the 2023 Mitou Jr Program. The video of the final presentation is available [here](https://youtu.be/VJOOFltOJJk?si=TGLMjtME0t7FvCNH).

Additionally, this project was supported by the 2024 Mitou IT Program. The video of the final presentation is available [here](https://youtu.be/YG5ikc-X_Kg?si=_lui-6JyiUlO3mpV).

<iframe width="560" height="315" src="https://www.youtube.com/embed/YG5ikc-X_Kg?si=XNVUfqXj8AKbQrw8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `,
    image: '/images/projects/a9n-project.png',
    technologies: ['C++20', 'x86_64 Assembly'],
    githubLink: 'https://github.com/horizon2038/A9N',
    demoLink: 'https://a9n-project.org',
    features: [
    ],
  },
  {
    id: 'a9nloader-rs',
    title: 'A9NLoader-rs',
    category: 'Rust-based Bootloader',
    shortDescription: 'Rust-based Bootloader for A9N Microkernel',
    longDescription: `
A9NLoader is a bootloader designed to launch the A9N Microkernel in accordance with the *A9N Boot Protocol (x86_64)*.

It properly loads the Kernel Executable and Init Executable, making the system operational. It is implemented using \`uefi-rs\`.
`,
    image: '/images/projects/a9nloader-rs.png',
    technologies: ['Rust', 'uefi-rs'],
    githubLink: 'https://github.com/horizon2038/A9NLoader-rs',
    demoLink: 'https://a9n-project.org/projects/a9nloader-rs',
    features: [
    ],
  },
  {
    id: 'nun',
    title: 'Nun',
    category: 'OS Framework/Runtime',
    shortDescription: 'User-mode OS framework and runtime for A9N Microkernel',
    longDescription: `
Designed and implemented Nun, a framework and runtime for building user-mode operating systems on top of A9N Microkernel.

Demonstrated the rapid development of a functional user-mode OS in under 3 minutes during a live demo [in this video](https://youtu.be/YG5ikc-X_Kg?si=Y2bl2xmjPRgs90_p&t=856).

## Acknowledgments

This project was supported by the 2024 Mitou IT Program. The video of the final presentation is available [here](https://youtu.be/YG5ikc-X_Kg?si=_lui-6JyiUlO3mpV).
`,
    image: '/images/projects/nun.png',
    technologies: ['Rust'],
    githubLink: 'https://github.com/horizon2038/Nun',
    demoLink: 'https://a9n-project.org/projects/nun',
    features: [
    ],
  },
  {
    id: 'koito',
    title: 'KOITO',
    category: 'Microkernel-based OS',
    shortDescription: 'Microkernel-based OS using A9N Microkernel and Nun',
    longDescription: `
*INFO: This project is currently private and will be made public in the future.*

KOITO is an OS written in Rust, implemented on top of the A9N Microkernel using Nun.
It features a user-level memory manager with a Buddy System and SLAB Allocator.

## Acknowledgments

This project was supported by the 2024 Mitou IT Program. The video of the final presentation is available [here](https://youtu.be/YG5ikc-X_Kg?si=_lui-6JyiUlO3mpV).
  `,
    image: '/images/projects/koito.png',
    technologies: ['Rust'],
  },
  {
    id: 'a9nloader',
    title: 'A9NLoader',
    category: 'Bootloader',
    shortDescription: 'Bootloader for A9N Microkernel',
    longDescription: `
A9NLoader is a bootloader designed to launch the A9N Microkernel in accordance with the *A9N Boot Protocol (x86_64)*.

It properly loads the Kernel Executable and Init Executable, making the system operational. It is implemented using EDK2.

## Acknowledgments

This project was supported by the 2023 Mitou Jr Program. The video of the final presentation is available [here](https://youtu.be/VJOOFltOJJk?si=TGLMjtME0t7FvCNH).

Additionally, this project was supported by the 2024 Mitou IT Program. The video of the final presentation is available [here](https://youtu.be/YG5ikc-X_Kg?si=_lui-6JyiUlO3mpV).
`,
    image: '/images/projects/a9nloader.png',
    technologies: ['C', 'EDK2'],
    githubLink: 'https://github.com/horizon2038/A9NLoader',
    features: [
    ],
  },
  {
    id: 'liba9n::variant',
    title: 'liba9n::variant',
    category: 'C++ Library',
    shortDescription: 'C++20 type-safe union (like std::variant) implementation',
    longDescription: `
A C++20 implementation of a type-safe union, similar to \`std::variant\`.
It supports features like pattern matching and visitor patterns, making it a versatile tool for managing multiple types in a single variable.
    `,
    image: '/images/projects/liba9n-variant.png',
    technologies: ['C++'],
    githubLink: 'https://github.com/horizon2038/liba9n-variant',
  },
  {
    id: 'shizukesa-server',
    title: 'Shizukesa Server',
    category: 'Protocol Server',
    shortDescription: 'Mini-project for a university course',
    longDescription: `
This is the Shizukesa Protocol Server, a mini-project implemented as part of a university course.

The Shizukesa Server collects a client's location and noise level. In response to a request, it provides a summary generated by a GPT.
This helps measure concentration potential and assists users in finding an optimal workspace.
    `,
    technologies: ['C++'],
    githubLink: 'https://github.com/horizon2038/shizukesa-server',
  },
  {
    id: 'h5n-printf',
    title: 'h5n-printf',
    category: 'C Library',
    shortDescription: 'Simple and educational printf implementation',
    longDescription: `
A simple and educational implementation of the \`printf\` function in C.
It supports basic format specifiers and is designed for learning purposes.
    `,
    image: '/images/projects/h5n-printf.png',
    technologies: ['C'],
    githubLink: 'https://github.com/horizon2038/h5n-printf',
  },
  {
    id: 'td4-emulator',
    title: 'TD4 Emulator',
    category: 'CPU Emulator',
    shortDescription: 'TD4(4-bit CPU) Emulator',
    longDescription: `
This is an emulator for TD4, a 4-bit CPU described in the book "How to Build a CPU. (Japanese: CPUの作り方)".
    `,
    image: '/images/projects/td4-emulator.png',
    technologies: ['C++'],
    githubLink: 'https://github.com/horizon2038/td4-emulator',
  },
  {
    id: 'b7k-interpreter',
    title: 'B7K Interpreter',
    category: 'Interpreter',
    shortDescription: 'Interpreter for the brainfuck programming language',
    longDescription: `
This is an extremely simple interpreter for the Brainfuck programming language. The code was implemented in about 30 minutes.
    `,
    image: '/images/projects/b7k-interpreter.png',
    technologies: ['C++'],
    githubLink: 'https://github.com/horizon2038/b7k-interpreter',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}
