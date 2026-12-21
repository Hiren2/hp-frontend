import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Users, Shield, Key, Sparkles, ChevronUp, ChevronDown } from "lucide-react";
import api from "../api/api";

const DEMO_ROLES = [
  {
    role: "user",
    label: "Client",
    email: "demo_user@hpsolutions.com",
    password: "demoPassword123",
    icon: User,
    activeClass: "bg-cyan-400 text-black shadow-[0_0_16px_rgba(34,211,238,0.45)]"
  },
  {
    role: "manager",
    label: "Manager",
    email: "demo_manager@hpsolutions.com",
    password: "demoPassword123",
    icon: Users,
    activeClass: "bg-fuchsia-400 text-black shadow-[0_0_16px_rgba(232,121,249,0.45)]"
  },
  {
    role: "admin",
    label: "Admin",
    email: "demo_admin@hpsolutions.com",
    password: "demoPassword123",
    icon: Shield,
    activeClass: "bg-emerald-400 text-black shadow-[0_0_16px_rgba(52,211,153,0.45)]"
  },
  {
    role: "superadmin",
    label: "Super",
    email: "demo_superadmin@hpsolutions.com",
    password: "demoPassword123",
    icon: Key,
    activeClass: "bg-rose-400 text-black shadow-[0_0_16px_rgba(251,113,133,0.45)]"
  }
];

export default function DemoRoleSwitcher() {
  const [switchingRole, setSwitchingRole] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    currentUser = null;
  }

  if (!currentUser?.isDemo) return null;

  const handleSwitch = async (target) => {
    if (switchingRole || currentUser.role === target.role) return;
    setSwitchingRole(target.role);

    try {
      const res = await api.post("/auth/login", {
        email: target.email,
        password: target.password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/dashboard";
    } catch (err) {
      console.error("DEMO SWITCH ERROR:", err);
      setSwitchingRole(null);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-30 max-w-[calc(100vw-2rem)] select-none">
      <div className="bg-[#080B14]/90 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_18px_50px_rgba(0,0,0,0.85)] p-1.5">
        <div className="flex items-center justify-between gap-2 px-2 py-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-amber-300">
            <Sparkles size={11} /> Sandbox Switch
          </span>
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="text-white/45 hover:text-white transition-colors p-0.5"
            aria-label="Toggle Demo Switcher"
          >
            {collapsed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-1 pt-1">
                {DEMO_ROLES.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentUser.role === item.role;
                  const isLoading = switchingRole === item.role;

                  return (
                    <button
                      key={item.role}
                      type="button"
                      disabled={Boolean(switchingRole)}
                      onClick={() => handleSwitch(item)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all disabled:opacity-50 ${
                        isActive
                          ? item.activeClass
                          : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.1]"
                      }`}
                    >
                      {isLoading ? (
                        <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Icon size={12} />
                      )}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}