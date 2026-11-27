import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Star, 
  GitFork, 
  ExternalLink, 
  Code2, 
  ArrowUpRight 
} from 'lucide-react';
import { personalData } from '../data/personal';
import { GitHubRepo } from '../types';
import { useSound } from '../context/SoundContext';

export const GithubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const { playClick } = useSound();

  const fallbackRepos: GitHubRepo[] = [
    {
      id: 101,
      name: 'AIpentestfi',
      description: 'AI-assisted automated web vulnerability assessment & penetration testing scanner utilizing Python, requests, and payload generators.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/AIpentestfi',
      language: 'Python',
      stargazers_count: 5,
      forks_count: 2,
      updated_at: new Date().toISOString()
    },
    {
      id: 102,
      name: 'CyberTwin-AI',
      description: 'Autonomous security twin and threat simulation framework modeling attack graphs and privilege escalation paths.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/CyberTwin-AI',
      language: 'Python',
      stargazers_count: 4,
      forks_count: 1,
      updated_at: new Date().toISOString()
    },
    {
      id: 103,
      name: 'eponew',
      description: 'Production full-stack web application engineered with Spring Boot, RESTful API endpoints, and secure database persistence.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/eponew',
      language: 'Java',
      stargazers_count: 3,
      forks_count: 1,
      updated_at: new Date().toISOString()
    },
    {
      id: 104,
      name: 'network-forensic',
      description: 'Digital forensics & incident response tools for PCAP network packet dissection, protocol telemetry, and anomalous traffic triage.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/network-forensic',
      language: 'Python',
      stargazers_count: 4,
      forks_count: 1,
      updated_at: new Date().toISOString()
    },
    {
      id: 105,
      name: 'red_teaming',
      description: 'Offensive security reconnaissance scripts, custom payload deliveries, and adversary emulation tooling developed in Python and Bash.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/red_teaming',
      language: 'Python',
      stargazers_count: 6,
      forks_count: 2,
      updated_at: new Date().toISOString()
    },
    {
      id: 106,
      name: 'Epoteck_Report',
      description: 'Comprehensive vulnerability assessment deliverable templates, audit logs, and remediation guidelines for enterprise client applications.',
      html_url: 'https://github.com/svw8c64y7r-dotcom/Epoteck_Report',
      language: 'Markdown',
      stargazers_count: 2,
      forks_count: 1,
      updated_at: new Date().toISOString()
    }
  ];

  useEffect(() => {
    let isMounted = true;
    const fetchGithubRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/svw8c64y7r-dotcom/repos?sort=updated&per_page=6', {
          headers: {
            'Accept': 'application/vnd.github.v3+json'
          }
        });
        if (response.ok) {
          const data = await response.json();
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setRepos(data);
          } else if (isMounted) {
            setRepos(fallbackRepos);
          }
        } else if (isMounted) {
          setRepos(fallbackRepos);
        }
      } catch {
        if (isMounted) setRepos(fallbackRepos);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchGithubRepos();
    return () => { isMounted = false; };
  }, []);

  const languageColors: Record<string, string> = {
    Python: 'bg-emerald-600',
    Java: 'bg-amber-600',
    TypeScript: 'bg-blue-600',
    JavaScript: 'bg-yellow-500',
    Markdown: 'bg-slate-500',
    Default: 'bg-forest'
  };

  return (
    <section id="github" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <span>Open Source Activity</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
              GitHub Repositories
            </h2>
            <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
              Public security tools, test scripts, penetration testing reports, and research repositories.
            </p>
          </div>

          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick && playClick()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-navy font-semibold text-xs border border-navy/15 hover:border-forest/40 hover:bg-forest/[0.04] transition-all shadow-soft-sm shrink-0"
          >
            <Github className="w-4 h-4 text-forest" />
            <span>@svw8c64y7r-dotcom</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-navy/40" />
          </a>
        </div>

        {/* Clean Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(repos.length > 0 ? repos : fallbackRepos).map((repo) => {
            const langDotColor = languageColors[repo.language || 'Default'] || languageColors.Default;

            return (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-forest/[0.08] text-forest flex items-center justify-center">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-navy/30 group-hover:text-forest group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <h3 className="font-sans font-bold text-base text-navy group-hover:text-forest transition-colors mb-2">
                    {repo.name}
                  </h3>

                  <p className="font-sans text-xs text-navy/65 leading-relaxed line-clamp-3 mb-6">
                    {repo.description || 'Security research tool and source code repository.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/[0.07] flex items-center justify-between text-xs font-sans text-navy/60">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${langDotColor}`} />
                    <span className="font-medium">{repo.language || 'Code'}</span>
                  </div>

                  <div className="flex items-center gap-3 text-navy/50 font-mono text-[11px]">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      <span>{repo.forks_count}</span>
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
};
