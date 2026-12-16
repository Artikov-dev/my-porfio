import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, FolderGit2, BookOpen, LogOut, Search, Activity } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { api } from '@/lib/api';
import { useSocketContext } from '@/contexts/SocketContext';

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { socket } = useSocketContext();

  const handleLogout = async () => {
    try {
      // Server clears the httpOnly auth cookies
      await api.post('/auth/logout');
    } catch {
      // Still leave the admin area locally
    }
    // Drop the admin socket session
    socket?.disconnect().connect();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Messages', path: '/admin/messages', icon: <MessageSquare className="w-5 h-5" /> },
    { name: 'Projects', path: '/admin/projects', icon: <FolderGit2 className="w-5 h-5" /> },
    { name: 'Blogs', path: '/admin/blogs', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'SEO Settings', path: '/admin/seo', icon: <Search className="w-5 h-5" /> },
    { name: 'System Health', path: '/admin/system', icon: <Activity className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Private pages: keep them out of search results (vercel.json also sends X-Robots-Tag) */}
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-background/50 backdrop-blur-xl hidden md:flex md:flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <span className="text-xl font-bold text-foreground dark:text-white tracking-tight">RA. Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link 
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-primary/20 text-primary font-medium' 
                    : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground dark:text-white'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col min-h-screen overflow-hidden">
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-xl flex items-center justify-between px-4 md:px-6">
          <h2 className="text-lg font-medium text-foreground dark:text-white">
            {navItems.find(i => location.pathname.startsWith(i.path))?.name || 'Admin'}
          </h2>
          <div className="flex items-center gap-4">
            {/* The sidebar (and its Sign Out) is desktop-only */}
            <button
              onClick={handleLogout}
              aria-label="Sign out"
              className="md:hidden p-2 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
              RA
            </div>
          </div>
        </header>
        {/* Mobile navigation: the sidebar is hidden below md, which left phones with no way to switch pages */}
        <nav aria-label="Admin sections" className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 py-2 border-b border-border bg-background/50 backdrop-blur-xl">
          {navItems.map(item => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 px-3 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-primary/20 text-primary font-medium'
                    : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground dark:text-white'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
