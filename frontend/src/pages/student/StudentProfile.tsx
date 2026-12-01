import React, { useEffect, useState } from 'react';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, Award, Plus, Trash2, CheckCircle2, Code, ExternalLink, Briefcase } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

export const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form states
  const [phone, setPhone] = useState('+91 98450 12345');
  const [address, setAddress] = useState('BEC Campus Hostel Block B, Bagalkot, Karnataka - 587102');
  const [dob, setDob] = useState('2003-08-14');
  const [githubUrl, setGithubUrl] = useState('https://github.com/rahul-sharma-bec');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/rahulsharma-edunexus');
  const [skills, setSkills] = useState<string[]>([
    'TypeScript',
    'React.js',
    'Python',
    'Node.js',
    'MongoDB',
    'Docker',
    'Machine Learning',
    'Data Structures & Algorithms',
    'FastAPI',
    'Tailwind CSS',
  ]);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/auth/me');
        const studentData = res.data.data?.profileDetail;
        if (studentData) {
          setProfile(studentData);
          if (studentData.phone) setPhone(studentData.phone);
          if (studentData.address) setAddress(studentData.address);
          if (studentData.dob) setDob(studentData.dob);
          if (studentData.skills && studentData.skills.length > 0) setSkills(studentData.skills);
        }
      } catch (err) {
        console.error('Failed to load profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (!skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.put('/students/profile', {
        phone,
        address,
        dob,
        skills,
      });
      addToast('success', 'Profile Updated', 'Student profile details updated successfully.');
      setIsEditing(false);
    } catch (err) {
      addToast('error', 'Update Failed', 'Could not update student profile.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-sm text-slate-500">Loading student profile...</div>;
  }

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            Student Profile & Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your personal data, academic credentials, verified certifications, and technical skill tags.
          </p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} size="sm">
            Edit Profile
          </Button>
        ) : (
          <Button onClick={() => setIsEditing(false)} variant="ghost" size="sm">
            Cancel Editing
          </Button>
        )}
      </div>

      {/* Main Profile Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-brand-500 shadow-lg shrink-0">
            <img
              src={profile?.avatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400'}
              alt={user?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{user?.name}</h2>
              <Badge variant="success">Active Student</Badge>
            </div>
            <p className="text-sm font-mono text-brand-600 dark:text-brand-400 font-bold">
              USN: {profile?.usn || user?.usn || '1EN21IS045'}
            </p>
            <p className="text-xs text-slate-500">
              Department of {profile?.department || 'Information Science & Engineering'} • Semester {profile?.semester || 6}
            </p>
          </div>
        </div>

        {/* Academic Overview Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-center">
          <div>
            <span className="text-[11px] text-slate-400">Cumulative CGPA</span>
            <p className="text-xl font-extrabold text-brand-600 mt-0.5">{profile?.cgpa || '8.72'}</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400">Attendance</span>
            <p className="text-xl font-extrabold text-emerald-500 mt-0.5">{profile?.attendancePercentage || 87.5}%</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400">Earned Credits</span>
            <p className="text-xl font-extrabold text-indigo-500 mt-0.5">{profile?.credits || 114} / 160</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-400">Admission Year</span>
            <p className="text-xl font-extrabold text-slate-700 dark:text-slate-300 mt-0.5">{profile?.admissionYear || 2023}</p>
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSave} className="space-y-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Institutional Email
              </label>
              <input
                type="email"
                disabled
                value={user?.email || 'student@edunexus.demo'}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Contact Phone
              </label>
              <input
                type="tel"
                disabled={!isEditing}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                disabled={!isEditing}
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Residential Address
              </label>
              <input
                type="text"
                disabled={!isEditing}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Bengaluru, Karnataka"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                GitHub Profile URL
              </label>
              <input
                type="text"
                disabled={!isEditing}
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="text"
                disabled={!isEditing}
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>
          </div>

          {/* Technical Skills Section */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Technical Skill Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-pink-200 dark:border-pink-400/30 text-sky-700 dark:text-sky-300 text-xs font-semibold"
                >
                  <span>{skill}</span>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-sky-400 hover:text-sky-700 font-bold"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>

            {isEditing && (
              <div className="flex gap-2 max-w-sm pt-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Next.js, PyTorch"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
                <Button type="button" onClick={handleAddSkill} size="sm">
                  Add
                </Button>
              </div>
            )}
          </div>

          {isEditing && (
            <div className="flex justify-end pt-4">
              <Button type="submit" isLoading={isSaving}>
                Save Profile Changes
              </Button>
            </div>
          )}
        </form>
      </Card>

      {/* Projects & Certifications Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Academic & Hackathon Projects */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-sky-500" />
              <span>Projects Portfolio</span>
            </h3>
            <Badge variant="primary" size="sm">3 Featured</Badge>
          </div>

          <div className="space-y-3">
            {[
              {
                title: 'EduNexus Smart Campus Platform',
                tech: 'React, TypeScript, Node.js, MongoDB',
                desc: 'Unified autonomous college portal handling academic records, real-time attendance, and AI campus assistant.',
              },
              {
                title: 'Autonomous Drone Path Planner',
                tech: 'Python, ROS, Gazebo, PyTorch',
                desc: 'Obstacle avoidance navigation algorithm developed for Smart India Hackathon internal qualifier.',
              },
              {
                title: 'Distributed Key-Value Cache Engine',
                tech: 'Go, gRPC, Raft Consensus',
                desc: 'Fault-tolerant distributed store supporting linearizable reads and atomic partition writes.',
              },
            ].map((p, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{p.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 hover:text-sky-500 cursor-pointer" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400">{p.desc}</p>
                <span className="inline-block text-[10px] font-mono text-pink-500 dark:text-pink-300 font-semibold">{p.tech}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Verified Certifications */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Verified Certifications</span>
            </h3>
            <Badge variant="success" size="sm">3 Verified</Badge>
          </div>

          <div className="space-y-3">
            {[
              {
                name: 'AWS Certified Solutions Architect – Associate',
                issuer: 'Amazon Web Services',
                validity: 'Issued: Jan 2024 • Expires: Jan 2027',
                certId: 'AWS-ASA-994821',
              },
              {
                name: 'Google Cloud Associate Cloud Engineer',
                issuer: 'Google Cloud Platform',
                validity: 'Issued: Oct 2024 • Expires: Oct 2027',
                certId: 'GCP-ACE-481023',
              },
              {
                name: 'Deep Learning Specialization (5 Courses)',
                issuer: 'DeepLearning.AI / Coursera',
                validity: 'Issued: May 2024 • Lifetime Credential',
                certId: 'COURSERA-DL-7729',
              },
            ].map((c, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{c.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400">{c.issuer} • <span className="font-mono text-[10px]">{c.certId}</span></p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">{c.validity}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
