import React, { useState, useEffect } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  CheckSquare, 
  LogOut, 
  Search, 
  Plus,
  CheckCircle2,
  XCircle,
  X,
  Activity,
  DollarSign,
  UserCheck,
  Ticket,
  MoreVertical,
  Filter,
  Lock,
  Mail,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  Dumbbell,
  Loader2,
  KeyRound,
  Building2,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

// --- MOCK DATA ---
const initialMembers = [
  { id: '1', name: 'Carlos Mendoza', cedula: '1723456789', plan: 'Plan Pro', status: 'Activo', expirationDate: '2023-11-15' },
  { id: '2', name: 'Ana Silva', cedula: '1712345678', plan: 'Plan Básico', status: 'Vencido', expirationDate: '2023-10-01' },
  { id: '3', name: 'Luis Paredes', cedula: '0923456781', plan: 'Plan Elite', status: 'Activo', expirationDate: '2023-10-25' },
  { id: '4', name: 'María Fernanda', cedula: '1755555555', plan: 'Plan Pro', status: 'Activo', expirationDate: '2023-10-28' },
  { id: '5', name: 'Juan Perez', cedula: '0911111111', plan: 'Plan Básico', status: 'Vencido', expirationDate: '2023-09-15' },
];

export default function AdminApp({ onLogoutMain }: { onLogoutMain: () => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('admin@titaniumforge.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [activeRole, setActiveRole] = useState<'admin' | 'recepcion'>('admin');
  const [loginFeedback, setLoginFeedback] = useState<string | null>(null);
  
  const [currentView, setCurrentView] = useState('dashboard');
  
  // App State
  const [members, setMembers] = useState(initialMembers);
  const [attendance, setAttendance] = useState<Record<string, Record<string, boolean>>>({
    '1': { L: true, M: false, X: true, J: false, V: true, S: false, D: false },
    '2': { L: false, M: true, X: false, J: true, V: false, S: false, D: false },
    '3': { L: true, M: true, X: true, J: true, V: true, S: false, D: false },
  });
  const [dayPasses, setDayPasses] = useState([
    { id: '1', name: 'Pedro Gomez', date: new Date().toISOString().split('T')[0] }
  ]);

  const handleRoleSelect = (role: 'admin' | 'recepcion') => {
    setActiveRole(role);
    if (role === 'admin') {
      setEmail('admin@titaniumforge.com');
      setPassword('admin123');
    } else {
      setEmail('recepcion@titaniumforge.com');
      setPassword('recepcion123');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setLoginFeedback('Por favor complete todos los campos.');
      return;
    }
    setLoginFeedback(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
    }, 900);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    onLogoutMain();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0f1d] flex text-slate-100 font-sans relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full flex min-h-screen">
          {/* Left Decorative Section (Desktop) */}
          <div className="hidden lg:flex lg:w-1/2 relative bg-slate-950/60 p-12 flex-col justify-between border-r border-slate-800/80 overflow-hidden">
            {/* Subtle Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
            
            {/* Top Logo */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-green-500/20">
                <Dumbbell size={24} strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-heading font-black text-2xl tracking-tighter uppercase text-white block">
                  TITANIUM <span className="text-green-400">FORGE</span>
                </span>
                <span className="text-xs text-slate-400 font-mono tracking-widest uppercase">GYM MANAGEMENT OS v2.4</span>
              </div>
            </div>

            {/* Center Content */}
            <div className="relative z-10 my-auto space-y-6 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-green-400 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                <span>SISTEMA DE CONTROL EN TIEMPO REAL</span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
                Control Total de tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-cyan-400">Gimnasio</span> en Un Solo Lugar.
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed">
                Gestión de miembros, control de asistencia diario, reportes financieros y monitoreo de pases de acceso con máxima seguridad.
              </p>

              {/* Stat Highlights Cards */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-3 text-green-400 mb-1">
                    <Users size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Capacidad</span>
                  </div>
                  <p className="text-2xl font-black text-white">1,280+</p>
                  <p className="text-xs text-slate-500 mt-1">Miembros activos</p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-3 text-blue-400 mb-1">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Seguridad</span>
                  </div>
                  <p className="text-2xl font-black text-white">99.9%</p>
                  <p className="text-xs text-slate-500 mt-1">Acceso verificado</p>
                </div>
              </div>
            </div>

            {/* Bottom Footer Quote */}
            <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/60 pt-6">
              <span>© 2026 Titanium Forge Systems</span>
              <span className="flex items-center gap-1 text-slate-400"><Sparkles size={14} className="text-green-400" /> Pro Edition</span>
            </div>
          </div>

          {/* Right Form Section */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 md:p-12 relative my-auto overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-md space-y-6 sm:space-y-8 my-auto py-4"
            >
              {/* Mobile Header Logo */}
              <div className="lg:hidden text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-slate-950 font-black mx-auto shadow-lg shadow-green-500/20">
                  <Dumbbell size={26} strokeWidth={2.5} />
                </div>
                <h1 className="text-2xl font-black text-white tracking-tight uppercase">TITANIUM <span className="text-green-400">FORGE</span></h1>
                <p className="text-slate-400 text-xs sm:text-sm">Sistema de Administración de Gimnasio</p>
              </div>

              {/* Login Container Box */}
              <div className="bg-slate-900/80 border border-slate-800 p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-xl space-y-5 sm:space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Iniciar Sesión</h2>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1">Selecciona tu perfil de acceso para continuar.</p>
                  </div>
                  <button 
                    type="button" 
                    onClick={onLogoutMain}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition-all bg-slate-800/80 hover:bg-slate-700/80 px-3 py-1.5 rounded-xl border border-slate-700/80 hover:border-slate-500 shrink-0 active:scale-95 shadow-sm mt-0.5"
                  >
                    <ArrowLeft size={14} className="text-green-400" />
                    <span>Regresar</span>
                  </button>
                </div>

                {/* Role Tabs */}
                <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-slate-950/80 rounded-2xl border border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('admin')}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                      activeRole === 'admin'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Building2 size={15} className="shrink-0" />
                    <span className="truncate">Administrador</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('recepcion')}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                      activeRole === 'recepcion'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <UserCheck size={15} className="shrink-0" />
                    <span className="truncate">Recepción</span>
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                  {loginFeedback && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium flex items-center gap-2">
                      <XCircle size={16} className="shrink-0" />
                      <span>{loginFeedback}</span>
                    </div>
                  )}

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Correo Electrónico
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="usuario@titaniumforge.com"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2.5 sm:py-3 text-white text-xs sm:text-sm placeholder:text-slate-600 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Contraseña
                      </label>
                      <button 
                        type="button" 
                        onClick={() => alert('Para soporte técnico o restablecer clave contacte al Administrador del Sistema.')}
                        className="text-[11px] sm:text-xs text-green-400 hover:underline font-medium"
                      >
                        ¿Olvidaste la clave?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 sm:py-3 text-white text-xs sm:text-sm placeholder:text-slate-600 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors p-1"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Checkbox */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
                      <input 
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-green-500 focus:ring-0 focus:ring-offset-0 cursor-pointer accent-green-500"
                      />
                      <span className="text-[11px] sm:text-xs">Mantener sesión iniciada</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-500 via-emerald-400 to-teal-400 hover:from-green-400 hover:to-teal-300 text-slate-950 font-black py-3 sm:py-3.5 px-5 rounded-xl transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wider uppercase mt-4 sm:mt-6 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Verificando...</span>
                      </>
                    ) : (
                      <>
                        <span>Ingresar al Sistema</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                {/* Demo Credentials Helper Card - Fully Responsive */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-slate-300 font-semibold text-xs">
                    <div className="flex items-center gap-1.5">
                      <KeyRound size={15} className="text-green-400 shrink-0" />
                      <span>Acceso de Prueba Rápido</span>
                    </div>
                    <span className="text-[10px] text-green-400/80 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                      Toca para cambiar
                    </span>
                  </div>

                  {/* Quick role switch buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleRoleSelect('admin')}
                      className={`text-left p-2 rounded-xl border text-[11px] transition-all ${
                        activeRole === 'admin'
                          ? 'bg-slate-800/90 border-green-500/50 text-white'
                          : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-slate-200 text-[10px] uppercase tracking-wider">Admin</div>
                      <div className="text-[10px] text-slate-400 truncate">admin@titaniumforge.com</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRoleSelect('recepcion')}
                      className={`text-left p-2 rounded-xl border text-[11px] transition-all ${
                        activeRole === 'recepcion'
                          ? 'bg-slate-800/90 border-green-500/50 text-white'
                          : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-slate-200 text-[10px] uppercase tracking-wider">Recepción</div>
                      <div className="text-[10px] text-slate-400 truncate">recepcion@titaniumforge.com</div>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono text-slate-400 bg-slate-900/70 p-2.5 rounded-xl border border-slate-800/60">
                    <div className="min-w-0 flex-1 truncate">
                      Usuario: <strong className="text-white font-sans text-xs select-all">{email}</strong>
                    </div>
                    <div className="shrink-0 text-slate-400">
                      Clave: <strong className="text-white font-sans text-xs select-all">{password}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  const navigate = (view: string) => {
    setCurrentView(view);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'members', label: 'Miembros', icon: Users },
    { id: 'checkin', label: 'Asistencia', icon: CheckSquare },
    { id: 'daypasses', label: 'Pases Diarios', icon: Ticket },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col md:flex-row text-slate-200 font-sans pb-24 md:pb-0">
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-800/90 backdrop-blur-md border-b border-slate-700/80 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-slate-950 font-black">
            <Dumbbell size={18} strokeWidth={2.5} />
          </div>
          <span className="font-heading font-black text-lg tracking-tight uppercase text-white">
            TITANIUM <span className="text-green-400">FORGE</span>
          </span>
        </div>
        <button 
          onClick={handleLogout} 
          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
          title="Cerrar sesión"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Salir</span>
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-slate-800 border-r border-slate-700 sticky top-0 h-screen">
        <div className="p-6">
          <h1 className="text-2xl font-black text-white tracking-tight">GymAdmin <span className="text-green-400">Pro</span></h1>
        </div>
        
        <nav className="mt-6 px-4 space-y-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                currentView === item.id 
                  ? 'bg-green-500/10 text-green-400' 
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4">
           <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={20} />
              Cerrar Sesión
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-slate-900 p-4 sm:p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'dashboard' && <DashboardView members={members} dayPasses={dayPasses} />}
            {currentView === 'members' && <MembersView members={members} setMembers={setMembers} />}
            {currentView === 'checkin' && <CheckInView members={members} attendance={attendance} setAttendance={setAttendance} />}
            {currentView === 'daypasses' && <DayPassesView dayPasses={dayPasses} setDayPasses={setDayPasses} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-800/95 backdrop-blur-lg border-t border-slate-700/80 z-40 flex justify-around items-center p-1.5 pb-safe shadow-2xl">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl min-w-[64px] transition-all ${
                isActive 
                  ? 'text-green-400 bg-green-500/10 border border-green-500/20 font-bold' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <item.icon size={20} className={isActive ? 'scale-110 transition-transform' : ''} />
              <span className="text-[10px] font-medium mt-1 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --- VIEWS ---

function DashboardView({ members, dayPasses }: { members: any[], dayPasses: any[] }) {
  const activeMembers = members.filter(m => m.status === 'Activo').length;
  const today = new Date().toISOString().split('T')[0];
  const todayPassesCount = dayPasses.filter(dp => dp.date === today).length;
  
  // Sort members by expiration date to find upcoming ones
  const upcomingExpirations = [...members]
    .filter(m => m.status === 'Activo')
    .slice(0, 3); // Mock logic for demo

  const attendanceData = [
    { name: 'Lun', checkins: 45 },
    { name: 'Mar', checkins: 52 },
    { name: 'Mié', checkins: 38 },
    { name: 'Jue', checkins: 65 },
    { name: 'Vie', checkins: 48 },
    { name: 'Sáb', checkins: 25 },
    { name: 'Dom', checkins: 12 },
  ];

  const revenueData = [
    { name: 'Sem 1', ingresos: 1200 },
    { name: 'Sem 2', ingresos: 950 },
    { name: 'Sem 3', ingresos: 1400 },
    { name: 'Sem 4', ingresos: 800 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Dashboard</h2>
      
      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Miembros Activos</p>
            <p className="text-2xl md:text-3xl font-black text-white">{activeMembers}</p>
          </div>
        </div>
        
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Ingresos del Mes</p>
            <p className="text-2xl md:text-3xl font-black text-white">$3,450</p>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Asistencias Hoy</p>
            <p className="text-2xl md:text-3xl font-black text-white">45</p>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
            <Ticket size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Pases Hoy</p>
            <p className="text-2xl md:text-3xl font-black text-white">{todayPassesCount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
          <h3 className="font-bold text-lg text-white mb-6">Asistencia Semanal</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#4ade80' }}
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                />
                <Bar dataKey="checkins" fill="#4ade80" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
          <h3 className="font-bold text-lg text-white mb-6">Ingresos del Mes</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Line type="monotone" dataKey="ingresos" stroke="#60a5fa" strokeWidth={3} dot={{ fill: '#60a5fa', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Upcoming Expirations */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-700 flex justify-between items-center">
          <h3 className="font-bold text-lg text-white">Próximos Vencimientos</h3>
          <span className="bg-yellow-500/10 text-yellow-500 text-xs font-bold px-3 py-1 rounded-full border border-yellow-500/20">Próximos 3 días</span>
        </div>
        <div className="divide-y divide-slate-700/50">
          {upcomingExpirations.map((member) => (
            <div key={member.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-700/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{member.name}</p>
                  <p className="text-sm text-slate-400">Vence: {member.expirationDate}</p>
                </div>
              </div>
              <span className="bg-slate-900 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-700">
                {member.plan}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MembersView({ members, setMembers }: { members: any[], setMembers: (m: any[]) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'Activo' | 'Inactivo'>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.cedula.includes(searchTerm);
    const matchesStatus = statusFilter === 'todos' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'Activo').length;
  const inactiveMembers = members.filter(m => m.status === 'Inactivo').length;

  const handleAddMember = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      cedula: formData.get('cedula') as string,
      plan: formData.get('plan') as string,
      status: 'Activo',
      expirationDate: '2026-12-31'
    };
    setMembers([newMember, ...members]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Gestión de Miembros</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Administra el acceso, planes y estado de tus clientes.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-slate-900 px-5 py-3 sm:py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 active:scale-95 text-sm"
        >
          <Plus size={20} strokeWidth={2.5} />
          <span>Nuevo Miembro</span>
        </button>
      </div>

      {/* Quick Stats Badges */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3 sm:p-4 flex flex-col justify-between">
          <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</span>
          <p className="text-lg sm:text-2xl font-black text-white mt-1">{totalMembers}</p>
        </div>
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3 sm:p-4 flex flex-col justify-between">
          <span className="text-[10px] sm:text-xs font-semibold text-green-400 uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            Activos
          </span>
          <p className="text-lg sm:text-2xl font-black text-green-400 mt-1">{activeMembers}</p>
        </div>
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3 sm:p-4 flex flex-col justify-between">
          <span className="text-[10px] sm:text-xs font-semibold text-red-400 uppercase tracking-wider">Inactivos</span>
          <p className="text-lg sm:text-2xl font-black text-red-400 mt-1">{inactiveMembers}</p>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-slate-800/50 rounded-2xl sm:rounded-3xl border border-slate-700/50 overflow-hidden flex flex-col shadow-xl shadow-black/10 backdrop-blur-sm">
        {/* Toolbar & Filters */}
        <div className="p-4 sm:p-5 border-b border-slate-700/50 flex flex-col md:flex-row gap-3.5 justify-between items-stretch md:items-center bg-slate-800/50">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o cédula..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs p-1"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Status Segmented Filter Pills */}
          <div className="flex items-center gap-1 p-1 bg-slate-900/60 rounded-xl border border-slate-700/80 text-xs overflow-x-auto">
            <button
              onClick={() => setStatusFilter('todos')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap text-xs ${
                statusFilter === 'todos'
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Todos ({totalMembers})
            </button>
            <button
              onClick={() => setStatusFilter('Activo')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap text-xs ${
                statusFilter === 'Activo'
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Activos ({activeMembers})
            </button>
            <button
              onClick={() => setStatusFilter('Inactivo')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap text-xs ${
                statusFilter === 'Inactivo'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Inactivos ({inactiveMembers})
            </button>
          </div>
        </div>

        {/* Mobile View: Cards List (< 768px) */}
        <div className="block md:hidden divide-y divide-slate-700/50">
          {filteredMembers.map((member) => (
            <div key={member.id} className="p-4 space-y-3 hover:bg-slate-700/20 transition-colors">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-white font-black text-sm shadow-inner shrink-0">
                    {member.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-white truncate">{member.name}</h4>
                    <p className="text-xs text-slate-400 font-mono">CI: {member.cedula}</p>
                  </div>
                </div>

                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                  member.status === 'Activo' 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {member.status === 'Activo' && <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>}
                  {member.status === 'Inactivo' && <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-1.5"></span>}
                  {member.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-700/30 text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-300 px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[11px]">
                    {member.plan}
                  </span>
                  <span className="text-[11px]">Vence: <strong className="text-slate-300 font-normal">{member.expirationDate}</strong></span>
                </div>
                <button className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}

          {filteredMembers.length === 0 && (
            <div className="p-8 text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 text-slate-500">
                <Users size={24} />
              </div>
              <p className="text-sm font-medium text-white">No se encontraron miembros</p>
              <p className="text-xs text-slate-500">Prueba ajustando el filtro o la búsqueda.</p>
            </div>
          )}
        </div>

        {/* Desktop View: Table (>= 768px) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/40 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-700/50">
                <th className="px-6 py-4">Usuario</th>
                <th className="px-6 py-4">Cédula</th>
                <th className="px-6 py-4">Plan Actual</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50 text-sm">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-700/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-white font-bold shadow-inner shrink-0">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-white group-hover:text-green-400 transition-colors">{member.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">Vence: {member.expirationDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300 font-mono text-xs">{member.cedula}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 shadow-sm">
                      {member.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                      member.status === 'Activo' 
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {member.status === 'Activo' && <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 animate-pulse"></span>}
                      {member.status === 'Inactivo' && <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-2"></span>}
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4">
                      <Users size={32} className="text-slate-500" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-1">No hay resultados</h3>
                    <p className="text-slate-500 text-sm">No se encontraron miembros que coincidan con la búsqueda.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add Member - Ultra Responsive */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-slate-800 rounded-2xl sm:rounded-3xl w-full max-w-lg border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto"
            >
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-slate-700/50 bg-slate-800/50 shrink-0">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">Registrar Miembro</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Completa los datos del nuevo cliente.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="w-9 h-9 rounded-full bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleAddMember} className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-semibold text-slate-300">Nombre Completo</label>
                  <input name="name" type="text" required placeholder="Ej. Juan Pérez" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-semibold text-slate-300">Cédula de Identidad</label>
                    <input name="cedula" type="text" required placeholder="Ej. 1700000000" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-semibold text-slate-300">Plan de Membresía</label>
                    <select name="plan" required className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all appearance-none cursor-pointer">
                      <option value="Plan Básico">Plan Básico - $45</option>
                      <option value="Plan Pro">Plan Pro - $120</option>
                      <option value="Plan Elite">Plan Elite - $400</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-end gap-2.5 sm:gap-3 border-t border-slate-700/50 mt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)} 
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-700 font-medium transition-colors order-2 sm:order-1"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-slate-900 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 order-1 sm:order-2"
                  >
                    Guardar Miembro
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckInView({ members, attendance, setAttendance }: { members: any[], attendance: Record<string, Record<string, boolean>>, setAttendance: React.Dispatch<React.SetStateAction<Record<string, Record<string, boolean>>>> }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const days = [
    { key: 'L', label: 'Lun' },
    { key: 'M', label: 'Mar' },
    { key: 'X', label: 'Mié' },
    { key: 'J', label: 'Jue' },
    { key: 'V', label: 'Vie' },
    { key: 'S', label: 'Sáb' },
    { key: 'D', label: 'Dom' },
  ];

  // Determine current day key for quick check-in (e.g. 0=Sun, 1=Mon -> map to L, M, X, J, V, S, D)
  const todayIndex = new Date().getDay(); // 0 is Sun, 1 is Mon
  const dayKeysMap = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  const todayKey = dayKeysMap[todayIndex] || 'L';

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.cedula.includes(searchTerm)
  );

  const toggleAttendance = (memberId: string, day: string) => {
    setAttendance(prev => ({
      ...prev,
      [memberId]: {
        ...prev[memberId],
        [day]: !prev[memberId]?.[day]
      }
    }));
  };

  // Calculate statistics
  let totalCheckinsThisWeek = 0;
  let membersWithTodayCheckin = 0;

  members.forEach(m => {
    const memberAtt = attendance[m.id] || {};
    Object.values(memberAtt).forEach(val => {
      if (val) totalCheckinsThisWeek++;
    });
    if (memberAtt[todayKey]) membersWithTodayCheckin++;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Control de Asistencia</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Registro y seguimiento semanal de asistencia de tus miembros.</p>
        </div>
      </div>

      {/* Quick Attendance Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3.5 sm:p-4">
          <div className="flex items-center gap-2 text-green-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Asistencias Hoy ({todayKey})
          </div>
          <p className="text-xl sm:text-2xl font-black text-white">{membersWithTodayCheckin} / {members.length}</p>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3.5 sm:p-4">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <UserCheck size={14} />
            Total Semanal
          </div>
          <p className="text-xl sm:text-2xl font-black text-white">{totalCheckinsThisWeek}</p>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Día Actual</div>
          <div className="text-base sm:text-lg font-bold text-green-400">
            {days.find(d => d.key === todayKey)?.label || 'Hoy'}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-slate-800/50 rounded-2xl sm:rounded-3xl border border-slate-700/50 overflow-hidden flex flex-col shadow-xl shadow-black/10 backdrop-blur-sm">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o cédula..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-700 rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/50 transition-all"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Mobile View: Responsive Cards Layout (< md) */}
        <div className="block md:hidden divide-y divide-slate-700/50">
          {filteredMembers.map((member) => {
            const memberAtt = attendance[member.id] || {};
            const isPresentToday = !!memberAtt[todayKey];

            return (
              <div key={member.id} className="p-4 space-y-3 hover:bg-slate-700/20 transition-colors">
                {/* Top Info */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-white font-black text-sm shrink-0">
                      {member.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-white truncate">{member.name}</h4>
                      <p className="text-xs text-slate-400 font-mono">CI: {member.cedula}</p>
                    </div>
                  </div>

                  {/* Quick Today Toggle */}
                  <button
                    onClick={() => toggleAttendance(member.id, todayKey)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                      isPresentToday 
                        ? 'bg-green-500 text-slate-950 shadow-md shadow-green-500/20' 
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    <CheckCircle2 size={15} />
                    <span>{isPresentToday ? 'Presente' : 'Marcar Hoy'}</span>
                  </button>
                </div>

                {/* Days Check Matrix */}
                <div className="pt-2 border-t border-slate-700/30">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">Semana Actual:</span>
                  <div className="grid grid-cols-7 gap-1.5">
                    {days.map(({ key, label }) => {
                      const checked = !!memberAtt[key];
                      const isToday = key === todayKey;

                      return (
                        <button
                          key={key}
                          onClick={() => toggleAttendance(member.id, key)}
                          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
                            checked
                              ? 'bg-green-500 text-slate-950 font-bold'
                              : isToday 
                                ? 'bg-slate-800 border-2 border-green-400/80 text-green-400'
                                : 'bg-slate-900/80 border border-slate-700/70 text-slate-400'
                          }`}
                        >
                          <span className="text-[9px] uppercase tracking-tighter opacity-80">{label}</span>
                          {checked ? (
                            <CheckCircle2 size={14} className="mt-0.5" />
                          ) : (
                            <span className="text-xs font-bold mt-0.5">{key}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredMembers.length === 0 && (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-white">No se encontraron miembros</p>
              <p className="text-xs text-slate-500">Intenta cambiar el término de búsqueda.</p>
            </div>
          )}
        </div>

        {/* Desktop View: Full Grid Table (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/40 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-700/50">
                <th className="px-6 py-4">Miembro</th>
                {days.map(({ key, label }) => (
                  <th key={key} className={`px-3 py-4 text-center ${key === todayKey ? 'text-green-400 font-bold' : ''}`}>
                    {label} ({key})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50 text-sm">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-200">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold">{member.name}</div>
                        <div className="text-xs text-slate-500 font-mono">{member.cedula}</div>
                      </div>
                    </div>
                  </td>
                  {days.map(({ key }) => {
                    const checked = !!attendance[member.id]?.[key];
                    return (
                      <td key={key} className="px-3 py-4 text-center">
                        <button
                          onClick={() => toggleAttendance(member.id, key)}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all mx-auto ${
                            checked 
                              ? 'bg-green-500 text-slate-950 font-bold shadow-md shadow-green-500/20 scale-105' 
                              : key === todayKey 
                                ? 'bg-slate-800 border-2 border-green-500/50 hover:bg-slate-700 text-green-400'
                                : 'bg-slate-900 border border-slate-700 hover:bg-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          {checked ? <CheckCircle2 size={18} /> : <span className="text-xs font-bold">{key}</span>}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-slate-500">
                    No se encontraron miembros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DayPassesView({ dayPasses, setDayPasses }: { dayPasses: any[], setDayPasses: React.Dispatch<React.SetStateAction<any[]>> }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddDayPass = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPass = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      date: new Date().toISOString().split('T')[0]
    };
    setDayPasses([newPass, ...dayPasses]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Pases Diarios</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Registro de visitas por un día e invitados.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-slate-900 px-5 py-3 sm:py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 text-sm active:scale-95"
        >
          <Plus size={20} strokeWidth={2.5} />
          <span>Registrar Pase</span>
        </button>
      </div>

      <div className="bg-slate-800/50 rounded-2xl sm:rounded-3xl border border-slate-700/50 overflow-hidden flex flex-col shadow-xl backdrop-blur-sm">
        {/* Mobile View (< md) */}
        <div className="block md:hidden divide-y divide-slate-700/50">
          {dayPasses.map((dp) => (
            <div key={dp.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-sm text-white">{dp.name}</h4>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Fecha: {dp.date}</p>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />
                Usado
              </span>
            </div>
          ))}

          {dayPasses.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">
              No hay pases diarios registrados.
            </div>
          )}
        </div>

        {/* Desktop View (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/40 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-700/50">
                <th className="px-6 py-4">Nombre</th>
                <th className="px-6 py-4">Fecha</th>
                <th className="px-6 py-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50 text-sm">
              {dayPasses.map((dp) => (
                <tr key={dp.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-white">{dp.name}</td>
                  <td className="px-6 py-4 text-slate-400 font-mono text-xs">{dp.date}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-500/10 text-green-400 border border-green-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 animate-pulse" />
                      Usado
                    </span>
                  </td>
                </tr>
              ))}
              {dayPasses.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                    No hay pases registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add Day Pass */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-slate-800 rounded-2xl sm:rounded-3xl w-full max-w-md border border-slate-700 shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]"
            >
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-slate-700/50 bg-slate-800/50 shrink-0">
                <h3 className="text-lg sm:text-xl font-bold text-white">Registrar Pase Diario</h3>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="w-9 h-9 rounded-full bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleAddDayPass} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-semibold text-slate-300">Nombre Completo del Visitante</label>
                  <input name="name" type="text" required placeholder="Ej. Carlos Mendoza" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-green-400 transition-all" />
                </div>
                <div className="pt-4 flex flex-col sm:flex-row justify-end gap-2.5 sm:gap-3 border-t border-slate-700/50 mt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)} 
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-700 font-medium transition-colors order-2 sm:order-1"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-slate-900 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 order-1 sm:order-2"
                  >
                    Registrar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
