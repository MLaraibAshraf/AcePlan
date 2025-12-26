import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { User, Bell, Palette, Shield, Download, Trash2, Timer } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useUserSettings } from '@/hooks/useUserSettings';

export default function Settings() {
  const { settings, updateSettings, isLoaded } = useUserSettings();
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState('');

  useEffect(() => {
    if (isLoaded) {
      setName(settings.name);
      setEmail(settings.email);
      setUniversity(settings.university);
    }
  }, [isLoaded, settings]);

  const handleExport = () => {
    const data = localStorage.getItem('study-planner-data');
    if (data) {
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'studyflow-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Data exported successfully!');
    }
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.removeItem('study-planner-data');
      localStorage.removeItem('study-planner-settings');
      localStorage.removeItem('study-planner-pomodoro-sessions');
      window.location.reload();
    }
  };

  const handleSave = () => {
    updateSettings({ name, email, university });
    toast.success('Settings saved successfully!');
  };

  return (
    <Layout>
      <div className="max-w-2xl space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Customize your study experience
          </p>
        </div>

        {/* Profile Section */}
        <div className="glass rounded-xl p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Profile</h2>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name" 
              />
              <p className="text-xs text-muted-foreground">This name will be shown in your dashboard greeting</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="university">University</Label>
              <Input 
                id="university" 
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="Your University" 
              />
            </div>
          </div>
        </div>

        {/* Pomodoro Settings */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.05s' }}>
          <div className="flex items-center gap-3 mb-6">
            <Timer className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Pomodoro Timer</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Work Duration (minutes)</Label>
              <Input
                type="number"
                min={1}
                max={60}
                value={settings.pomodoroWork}
                onChange={(e) => updateSettings({ pomodoroWork: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>Short Break (minutes)</Label>
              <Input
                type="number"
                min={1}
                max={30}
                value={settings.pomodoroShortBreak}
                onChange={(e) => updateSettings({ pomodoroShortBreak: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>Long Break (minutes)</Label>
              <Input
                type="number"
                min={1}
                max={60}
                value={settings.pomodoroLongBreak}
                onChange={(e) => updateSettings({ pomodoroLongBreak: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>Sessions before long break</Label>
              <Input
                type="number"
                min={1}
                max={10}
                value={settings.sessionsBeforeLongBreak}
                onChange={(e) => updateSettings({ sessionsBeforeLongBreak: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-6">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Get notified about study reminders</p>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Study Reminders</p>
                <p className="text-sm text-muted-foreground">Daily reminders to keep your streak</p>
              </div>
              <Switch checked={reminders} onCheckedChange={setReminders} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Weekly Progress Report</p>
                <p className="text-sm text-muted-foreground">Receive a weekly summary email</p>
              </div>
              <Switch checked={weeklyReport} onCheckedChange={setWeeklyReport} />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-6">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Theme</p>
                <p className="text-sm text-muted-foreground">Currently using dark theme</p>
              </div>
              <Button variant="secondary" size="sm">Dark</Button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Data Management</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Export Data</p>
                <p className="text-sm text-muted-foreground">Download all your study data</p>
              </div>
              <Button variant="secondary" size="sm" onClick={handleExport} className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Clear All Data</p>
                <p className="text-sm text-muted-foreground">Reset app to default state</p>
              </div>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={handleClearData}
                className="gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        </div>

        <Button className="w-full" onClick={handleSave}>Save Changes</Button>
      </div>
    </Layout>
  );
}
