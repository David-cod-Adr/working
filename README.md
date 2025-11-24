# FieldBook - Premium Soccer Field Booking

FieldBook is a modern, premium platform designed for booking soccer fields with ease. It offers a seamless experience for users to find, view, and reserve world-class pitches, while providing facility managers with a robust dashboard to manage bookings.

Admin for login in the website
Email : admin@fieldbook.com
password : admin123

## ✨ Features

- **🏟️ Premium Venues**: Browse a curated collection of professional-grade soccer fields.
- **⚡ Instant Booking**: Real-time availability checks and instant reservation confirmation.
- **🔐 Secure Authentication**: Robust user authentication and management powered by Supabase.
- **📱 Fully Responsive**: A stunning, mobile-first design that works perfectly on all devices.
- **🛠️ Admin Dashboard**: Comprehensive tools for administrators to manage fields, view bookings, and handle reservations.
- **🎨 Modern UI/UX**: Built with Radix UI and Tailwind CSS for a polished, accessible, and beautiful interface.

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)
- **Backend & Auth**: [Supabase](https://supabase.com/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)

## 🛠️ Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) (recommended) or npm/yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up Environment Variables**

   Create a `.env.local` file in the root directory. You can copy the `.env.example` if available, or add the following keys:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   > **Note**: You will need a Supabase project to obtain these credentials.

4. **Run the development server**

   ```bash
   pnpm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── admin/            # Admin dashboard routes
│   ├── auth/             # Authentication routes (sign-in, sign-up)
│   ├── dashboard/        # User dashboard
│   └── page.tsx          # Landing page
├── components/           # Reusable React components
│   ├── ui/               # Base UI components (buttons, inputs, etc.)
│   └── ...               # Feature-specific components
├── lib/                  # Utility functions and libraries
│   └── supabase/         # Supabase client configuration
├── public/               # Static assets
└── styles/               # Global styles
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the [MIT License](LICENSE).
