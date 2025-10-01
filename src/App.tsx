import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Download } from 'lucide-react';

const CompetencyFramework = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const [activeView, setActiveView] = useState('framework');

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const competencyDomains = [
    {
      id: 'strategic',
      name: 'Strategic Leadership & Vision',
      color: 'bg-indigo-50 border-indigo-200',
      competencies: [
        {
          id: 'SL1',
          name: 'Systems Thinking for Digital Transformation',
          description: 'Apply holistic, systems-level thinking to analyze and design digital education transformation initiatives that account for interdependencies across technical, pedagogical, organizational, and policy dimensions',
          proficiencyLevels: [
            'Identify components of education systems affected by digital transformation',
            'Analyze relationships and dependencies between system components',
            'Design integrated transformation strategies accounting for system dynamics',
            'Lead system-wide change initiatives with adaptive management approaches'
          ],
          modules: ['M1', 'M2', 'M7']
        },
        {
          id: 'SL2',
          name: 'Strategic Planning & Roadmap Development',
          description: 'Develop comprehensive, context-specific digital transformation roadmaps aligned with national education goals and international frameworks (SDG4, Six Pillars)',
          proficiencyLevels: [
            'Understand strategic planning frameworks and their components',
            'Conduct situational analysis using established frameworks',
            'Design multi-year roadmaps with clear milestones and success metrics',
            'Adapt and iterate strategies based on implementation feedback'
          ],
          modules: ['M1', 'M7']
        },
        {
          id: 'SL3',
          name: 'Change Management & Leadership',
          description: 'Lead participative change processes that build buy-in, overcome resistance, and create sustainable organizational cultures supporting digital innovation',
          proficiencyLevels: [
            'Recognize change management principles and common resistance patterns',
            'Apply structured change methodologies to education contexts',
            'Design and implement multi-stakeholder change initiatives',
            'Build cultures of continuous improvement and experimentation'
          ],
          modules: ['M2', 'M4']
        }
      ]
    },
    {
      id: 'governance',
      name: 'Governance & Policy',
      color: 'bg-emerald-50 border-emerald-200',
      competencies: [
        {
          id: 'GP1',
          name: 'Policy Framework Development',
          description: 'Design and implement comprehensive digital education policies that address governance, regulation, equity, and sustainability considerations',
          proficiencyLevels: [
            'Understand policy development processes and regulatory frameworks',
            'Analyze existing policies for gaps and opportunities',
            'Draft context-appropriate digital education policies',
            'Implement and evaluate policy effectiveness with iterative refinement'
          ],
          modules: ['M2']
        },
        {
          id: 'GP2',
          name: 'Stakeholder Coordination & Partnerships',
          description: 'Map, engage, and coordinate diverse stakeholders including government agencies, private sector, civil society, and international partners to build effective EdTech ecosystems',
          proficiencyLevels: [
            'Identify and map key stakeholders using power/interest analysis',
            'Develop stakeholder engagement strategies and communication plans',
            'Facilitate multi-stakeholder coordination and partnership development',
            'Sustain ecosystem partnerships with governance mechanisms'
          ],
          modules: ['M2', 'M7']
        },
        {
          id: 'GP3',
          name: 'Ethical AI & Data Governance',
          description: 'Establish governance frameworks ensuring responsible, ethical, and equitable use of AI and data in education, including privacy protection and bias mitigation',
          proficiencyLevels: [
            'Understand ethical principles and regulatory requirements for AI/data use',
            'Assess AI systems and data practices for ethical risks',
            'Design governance frameworks addressing privacy, security, and equity',
            'Implement monitoring and accountability mechanisms'
          ],
          modules: ['M2', 'M5']
        }
      ]
    },
    {
      id: 'technical',
      name: 'Technical Evaluation & Implementation',
      color: 'bg-violet-50 border-violet-200',
      competencies: [
        {
          id: 'TE1',
          name: 'EdTech Solution Evaluation',
          description: 'Apply rigorous evaluation frameworks (EdTech for Good, Six Pillars) to assess digital learning solutions across safety, impact, design, reach, and equity dimensions',
          proficiencyLevels: [
            'Understand evaluation frameworks and assessment criteria',
            'Apply frameworks to evaluate specific EdTech solutions',
            'Compare solutions and make evidence-based recommendations',
            'Design evaluation processes for procurement and implementation'
          ],
          modules: ['M1', 'M3']
        },
        {
          id: 'TE2',
          name: 'Infrastructure Planning & Connectivity',
          description: 'Design equitable infrastructure and connectivity strategies using frameworks like Giga, addressing hardware, software, cybersecurity, and last-mile connectivity challenges',
          proficiencyLevels: [
            'Assess current infrastructure and connectivity status',
            'Understand connectivity models and technology options',
            'Design comprehensive infrastructure strategies addressing equity',
            'Implement and monitor connectivity initiatives at scale'
          ],
          modules: ['M6']
        },
        {
          id: 'TE3',
          name: 'Content & Curriculum Integration',
          description: 'Evaluate, curate, and develop high-quality digital learning content including OER, ensuring curriculum alignment, cultural appropriateness, and pedagogical soundness',
          proficiencyLevels: [
            'Understand quality criteria for digital learning content',
            'Evaluate content for quality, alignment, and appropriateness',
            'Design content development and curation strategies',
            'Implement quality assurance processes for content at scale'
          ],
          modules: ['M3']
        }
      ]
    },
    {
      id: 'data',
      name: 'Data-Driven Decision Making',
      color: 'bg-amber-50 border-amber-200',
      competencies: [
        {
          id: 'DD1',
          name: 'Education Data Systems Design',
          description: 'Design and implement integrated education data systems (EMIS, LMS) that enable collection, analysis, and use of data for decision-making at multiple levels',
          proficiencyLevels: [
            'Understand education data architectures and system components',
            'Identify data collection and integration opportunities',
            'Design data systems meeting stakeholder needs',
            'Implement systems with appropriate governance and quality assurance'
          ],
          modules: ['M5']
        },
        {
          id: 'DD2',
          name: 'Learning Analytics & Evidence Use',
          description: 'Generate actionable insights from educational data through analytics, visualization, and reporting to drive continuous improvement and personalized learning',
          proficiencyLevels: [
            'Understand learning analytics concepts and applications',
            'Interpret data visualizations and analytics outputs',
            'Design analytics strategies for different stakeholder needs',
            'Build data-informed decision-making cultures'
          ],
          modules: ['M5']
        },
        {
          id: 'DD3',
          name: 'Impact Measurement & Evaluation',
          description: 'Design and implement robust frameworks for measuring the impact of educational technology interventions on learning outcomes and system performance',
          proficiencyLevels: [
            'Understand evaluation methodologies and impact frameworks',
            'Design evaluation plans with appropriate indicators',
            'Collect and analyze implementation and impact data',
            'Use evidence to inform policy and practice improvements'
          ],
          modules: ['M5', 'M7']
        }
      ]
    },
    {
      id: 'capacity',
      name: 'Capacity Building & Professional Development',
      color: 'bg-rose-50 border-rose-200',
      competencies: [
        {
          id: 'CB1',
          name: 'Teacher Professional Development Design',
          description: 'Design and implement effective professional development programs building educator digital and AI competencies using frameworks like DigCompEdu and UNESCO ICT CFT',
          proficiencyLevels: [
            'Apply digital competency frameworks to assess teacher needs',
            'Understand effective PD design principles and delivery models',
            'Design comprehensive PD programs with support systems',
            'Implement and evaluate scalable PD initiatives'
          ],
          modules: ['M4']
        },
        {
          id: 'CB2',
          name: 'Community Engagement & Digital Inclusion',
          description: 'Develop strategies engaging parents, communities, and diverse stakeholders in digital learning while addressing digital divides and promoting inclusive practices',
          proficiencyLevels: [
            'Understand barriers to digital inclusion in different contexts',
            'Design community engagement strategies for digital initiatives',
            'Implement inclusive practices addressing accessibility and equity',
            'Build sustainable community support for digital transformation'
          ],
          modules: ['M4', 'M6']
        },
        {
          id: 'CB3',
          name: 'Innovation Culture Development',
          description: 'Foster organizational cultures that support experimentation, learning from failure, and continuous improvement in educational technology adoption',
          proficiencyLevels: [
            'Understand principles of innovation and organizational learning',
            'Identify barriers to innovation in education systems',
            'Design approaches promoting safe experimentation (e.g., sandboxes)',
            'Build sustainable cultures of innovation and improvement'
          ],
          modules: ['M4']
        }
      ]
    },
    {
      id: 'financial',
      name: 'Financial Sustainability & Resource Management',
      color: 'bg-orange-50 border-orange-200',
      competencies: [
        {
          id: 'FS1',
          name: 'Total Cost of Ownership Analysis',
          description: 'Conduct comprehensive TCO analysis for EdTech investments accounting for all direct and indirect costs over the full technology lifecycle',
          proficiencyLevels: [
            'Understand TCO components and cost categories',
            'Identify and estimate all costs for specific EdTech solutions',
            'Compare cost-effectiveness of alternative solutions',
            'Use TCO analysis to inform procurement and sustainability planning'
          ],
          modules: ['M7']
        },
        {
          id: 'FS2',
          name: 'Innovative Financing & Partnership Models',
          description: 'Design blended financing approaches leveraging diverse funding sources including public-private partnerships, results-based financing, and philanthropic engagement',
          proficiencyLevels: [
            'Understand financing mechanisms and partnership models',
            'Assess financing options for specific contexts and initiatives',
            'Design comprehensive financing strategies with risk mitigation',
            'Negotiate and manage partnerships ensuring sustainability'
          ],
          modules: ['M7']
        },
        {
          id: 'FS3',
          name: 'Sustainable Technology Management',
          description: 'Integrate circular economy principles and sustainable practices into technology procurement, deployment, and lifecycle management',
          proficiencyLevels: [
            'Understand sustainability principles in EdTech contexts',
            'Assess technologies for environmental and social sustainability',
            'Design procurement and management approaches prioritizing sustainability',
            'Implement green technology practices at scale'
          ],
          modules: ['M7']
        }
      ]
    }
  ];

  const moduleCompetencyMap = [
    {
      module: 'Module 1',
      name: 'Technology in Education System Transformation',
      competencies: ['SL1', 'SL2', 'TE1'],
      keyActivities: [
        'Six Pillars National Context Mapping',
        'Digital Transformation Roadmap Design',
        'Cross-Country Learning Exchange'
      ],
      assessments: [
        'Apply Six Pillars Framework to national context',
        'Create 3-year transformation roadmap',
        'Peer evaluation of roadmaps'
      ]
    },
    {
      module: 'Module 2',
      name: 'Coordination and Leadership',
      competencies: ['SL3', 'GP1', 'GP2', 'GP3'],
      keyActivities: [
        'Stakeholder Mapping Exercise',
        'Change Management Strategy Design',
        'Policy Framework Workshop'
      ],
      assessments: [
        'Comprehensive stakeholder analysis',
        'Change management plan development',
        'Draft digital education policy'
      ]
    },
    {
      module: 'Module 3',
      name: 'Content and Solutions',
      competencies: ['TE1', 'TE3'],
      keyActivities: [
        'EdTech Solution Evaluation using EdTech for Good Framework',
        'Content Localisation Strategy Development',
        'OER Planning and Resource Sharing'
      ],
      assessments: [
        'Solution evaluation using five-pillar framework',
        'Localisation plan with implementation timeline',
        'OER strategy proposal'
      ]
    },
    {
      module: 'Module 4',
      name: 'Culture and Capacity',
      competencies: ['CB1', 'CB2', 'CB3'],
      keyActivities: [
        'Digital Competency Mapping using DigCompEdu',
        'Professional Development Program Design',
        'Community Engagement Strategy'
      ],
      assessments: [
        'Competency gap analysis',
        'Comprehensive PD program design',
        'Community engagement plan'
      ]
    },
    {
      module: 'Module 5',
      name: 'Data and Evidence',
      competencies: ['DD1', 'DD2', 'DD3', 'GP3'],
      keyActivities: [
        'EMIS/LMS Integration Planning',
        'Learning Analytics Dashboard Design',
        'Early Warning System Development'
      ],
      assessments: [
        'Data system architecture design',
        'Analytics framework with ethical considerations',
        'Predictive analytics protocol'
      ]
    },
    {
      module: 'Module 6',
      name: 'Connectivity and Infrastructure',
      competencies: ['TE2', 'CB2'],
      keyActivities: [
        'Connectivity Assessment using Giga Methodology',
        'Infrastructure Investment Strategy Design',
        'Equity-Focused Implementation Planning'
      ],
      assessments: [
        'School connectivity gap analysis',
        'Comprehensive infrastructure strategy',
        'Partnership and sustainability plan'
      ]
    },
    {
      module: 'Module 7',
      name: 'Cost and Sustainability',
      competencies: ['SL1', 'SL2', 'FS1', 'FS2', 'FS3', 'GP2', 'DD3'],
      keyActivities: [
        'Total Cost of Ownership Analysis',
        'Innovative Financing Strategy Design',
        'Partnership and Sustainability Planning'
      ],
      assessments: [
        '5-year TCO analysis for EdTech implementation',
        'Blended financing approach design',
        'Sustainability monitoring framework'
      ]
    }
  ];

  const renderFrameworkView = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
        <h3 className="text-xl font-bold mb-4">Framework Overview</h3>
        <p className="text-gray-700 mb-4">
          This competency framework defines what EdTech leaders in education ministries should be able to DO 
          by the end of the course. Each competency includes four progressive proficiency levels, allowing 
          participants to develop from understanding to implementation and leadership.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {competencyDomains.map(domain => (
            <div key={domain.id} className={`p-4 rounded-lg border-2 ${domain.color}`}>
              <h4 className="font-bold mb-2">{domain.name}</h4>
              <p className="text-sm text-gray-600">{domain.competencies.length} competencies</p>
            </div>
          ))}
        </div>
      </div>

      {competencyDomains.map(domain => (
        <div key={domain.id} className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
          <div
            className={`${domain.color} p-4 cursor-pointer flex items-center justify-between`}
            onClick={() => toggleSection(domain.id)}
          >
            <h3 className="text-lg font-bold">{domain.name}</h3>
            {expandedSections[domain.id] ? <ChevronDown /> : <ChevronRight />}
          </div>
          
          {expandedSections[domain.id] && (
            <div className="p-6 space-y-6">
              {domain.competencies.map(comp => (
                <div key={comp.id} className="border-l-4 border-gray-300 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="inline-block bg-gray-200 text-gray-700 text-xs font-bold px-2 py-1 rounded mr-2">
                        {comp.id}
                      </span>
                      <h4 className="inline font-bold text-gray-900">{comp.name}</h4>
                    </div>
                    <div className="text-xs text-gray-500">
                      {comp.modules.join(', ')}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{comp.description}</p>
                  <div className="bg-gray-50 p-3 rounded">
                    <h5 className="text-sm font-semibold mb-2">Proficiency Progression:</h5>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                      {comp.proficiencyLevels.map((level, idx) => (
                        <li key={idx}>{level}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderMatrixView = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
        <h3 className="text-xl font-bold mb-4">Module-Competency Matrix</h3>
        <p className="text-gray-700 mb-4">
          This matrix shows which competencies are developed in each module, along with the key activities 
          and assessments that build those competencies.
        </p>
      </div>

      {moduleCompetencyMap.map((module, idx) => (
        <div key={idx} className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
          <div
            className="bg-indigo-50 border-b-2 border-indigo-200 p-4 cursor-pointer flex items-center justify-between"
            onClick={() => toggleSection(`module-${idx}`)}
          >
            <div>
              <h3 className="text-lg font-bold">{module.module}</h3>
              <p className="text-sm text-gray-600">{module.name}</p>
            </div>
            {expandedSections[`module-${idx}`] ? <ChevronDown /> : <ChevronRight />}
          </div>
          
          {expandedSections[`module-${idx}`] && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-3 text-gray-900">Target Competencies</h4>
                  <div className="space-y-2">
                    {module.competencies.map(compId => {
                      const comp = competencyDomains
                        .flatMap(d => d.competencies)
                        .find(c => c.id === compId);
                      const domain = competencyDomains.find(d => 
                        d.competencies.some(c => c.id === compId)
                      );
                      return (
                        <div key={compId} className={`p-3 rounded border ${domain.color}`}>
                          <span className="font-semibold text-sm">{compId}:</span>
                          <span className="text-sm ml-2">{comp.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold mb-3 text-gray-900">Key Learning Activities</h4>
                    <ul className="space-y-2">
                      {module.keyActivities.map((activity, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-indigo-600 mr-2">•</span>
                          <span className="text-sm text-gray-700">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold mb-3 text-gray-900">Assessment Approaches</h4>
                    <ul className="space-y-2">
                      {module.assessments.map((assessment, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-600 mr-2">✓</span>
                          <span className="text-sm text-gray-700">{assessment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            EdTech Leadership Competency Framework
          </h1>
          <p className="text-gray-600">
            For Education Ministry Leaders | 7 Modules | 18 Core Competencies
          </p>
        </div>

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setActiveView('framework')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeView === 'framework'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-300'
            }`}
          >
            Competency Framework
          </button>
          <button
            onClick={() => setActiveView('matrix')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeView === 'matrix'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-300'
            }`}
          >
            Module Matrix
          </button>
        </div>

        {activeView === 'framework' ? renderFrameworkView() : renderMatrixView()}

      </div>
    </div>
  );
};

export default CompetencyFramework;