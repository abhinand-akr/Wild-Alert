import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  LayoutDashboard,
  Upload,
  Bot,
  PhoneCall,
  Bell,
  MessageSquare,
  MessageCircle,
  Users,
  History,
  Settings,
  HelpCircle
} from 'lucide-react';

export const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === 'admin';

  const userNav = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Upload Video', path: '/upload', icon: Upload },
    { name: 'AI Assistant', path: '/ai-chat', icon: Bot },
    { name: 'Emergency Contacts', path: '/emergency', icon: PhoneCall },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Admin Chat', path: '/chat', icon: MessageSquare },
    { name: 'Feedback', path: '/feedback', icon: MessageCircle }
  ];

  const adminNav = [
    { name: 'Admin Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Upload History', path: '/admin/uploads', icon: History },
    { name: 'Emergency Contacts', path: '/admin/emergency', icon: PhoneCall },
    { name: 'Broadcast Alerts', path: '/admin/notifications', icon: Bell },
    { name: 'User Feedbacks', path: '/admin/feedback', icon: HelpCircle },
    { name: 'Live User Chats', path: '/admin/chat', icon: MessageSquare },
    { name: 'System Config', path: '/admin/config', icon: Settings }
  ];

  const navItems = isAdmin ? adminNav : userNav;

  return (
    <aside className="w-64 bg-slate-800/50 border-r border-slate-700 min-h-[calc(100vh-4rem)] p-4 hidden md:block">
      <div className="space-y-1">
        <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          {isAdmin ? 'Administration' : 'User Menu'}
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
};
