export function ProjectDiagram({ diagramKey }) {
  switch (diagramKey) {
    case 'terraform':
      return (
        <svg
          viewBox="0 0 480 260"
          className="w-full h-full"
          role="img"
          aria-label="AWS VPC and Modular Terraform Provisioning Schematic"
        >
          <rect
            x="24"
            y="26"
            width="128"
            height="72"
            rx="12"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="88"
            y="56"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#3F6693"
          >
            TERRAFORM HCL
          </text>
          <text
            x="88"
            y="76"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fill="#5F6976"
          >
            vars • modules
          </text>

          <path d="M152 62 L204 62" stroke="#5D89BA" strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="204,58 212,62 204,66" fill="#5D89BA" />

          <rect
            x="216"
            y="22"
            width="240"
            height="216"
            rx="16"
            fill="#FFFFFF"
            stroke="#5D89BA"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x="236"
            y="46"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#242A33"
          >
            AWS VPC (10.0.0.0/16)
          </text>

          <rect
            x="236"
            y="64"
            width="200"
            height="66"
            rx="12"
            fill="#F2F5FA"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="252"
            y="86"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#3F6693"
          >
            PUBLIC SUBNET
          </text>
          <text x="252" y="108" fontFamily="Inter, sans-serif" fontSize="11" fill="#242A33">
            IGW • NAT • Bastion / ALB
          </text>

          <rect
            x="236"
            y="146"
            width="200"
            height="70"
            rx="12"
            fill="#F1F6F5"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="252"
            y="168"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#4A7568"
          >
            PRIVATE SUBNET
          </text>
          <text x="252" y="190" fontFamily="Inter, sans-serif" fontSize="11" fill="#242A33">
            EC2 Compute • IAM • State
          </text>

          <rect
            x="24"
            y="146"
            width="128"
            height="72"
            rx="12"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="88"
            y="176"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#4A7568"
          >
            STATE WORKFLOW
          </text>
          <text
            x="88"
            y="196"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fill="#5F6976"
          >
            init → plan → apply
          </text>

          <path d="M88 98 L88 138" stroke="#7AA698" strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="84,138 88,146 92,138" fill="#7AA698" />
        </svg>
      );

    case 'docker':
      return (
        <svg
          viewBox="0 0 480 260"
          className="w-full h-full"
          role="img"
          aria-label="Docker Compose Multi-Container Flow Diagram"
        >
          <rect
            x="20"
            y="22"
            width="440"
            height="216"
            rx="16"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x="38"
            y="46"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#242A33"
          >
            DOCKER COMPOSE MULTI-CONTAINER FLOW
          </text>

          <rect
            x="38"
            y="84"
            width="116"
            height="90"
            rx="12"
            fill="#F2F5FA"
            stroke="#5D89BA"
            strokeWidth="1.5"
          />
          <text
            x="96"
            y="114"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#3F6693"
          >
            REACT UI
          </text>
          <text
            x="96"
            y="136"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fill="#5F6976"
          >
            env.js runtime
          </text>
          <text
            x="96"
            y="156"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#5F6976"
          >
            :3000
          </text>

          <path d="M154 129 L176 129" stroke="#5D89BA" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="176,125 184,129 176,133" fill="#5D89BA" />

          <rect
            x="184"
            y="84"
            width="116"
            height="90"
            rx="12"
            fill="#FFFFFF"
            stroke="#242A33"
            strokeWidth="1.5"
          />
          <text
            x="242"
            y="114"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#242A33"
          >
            REST API
          </text>
          <text
            x="242"
            y="136"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fill="#5F6976"
          >
            --no-cache
          </text>
          <text
            x="242"
            y="156"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#5F6976"
          >
            :8080
          </text>

          <path d="M300 129 L322 129" stroke="#7AA698" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="322,125 330,129 322,133" fill="#7AA698" />

          <rect
            x="330"
            y="84"
            width="112"
            height="90"
            rx="12"
            fill="#F1F6F5"
            stroke="#7AA698"
            strokeWidth="1.5"
          />
          <text
            x="386"
            y="114"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#4A7568"
          >
            MONGODB
          </text>
          <text
            x="386"
            y="136"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fill="#5F6976"
          >
            Persistent Vol
          </text>
          <text
            x="386"
            y="156"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#5F6976"
          >
            :27017
          </text>

          <text
            x="240"
            y="214"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#5F6976"
          >
            BRIDGE NETWORK • DYNAMIC ENV INJECTION
          </text>
        </svg>
      );

    case 'crmbe':
      return (
        <svg
          viewBox="0 0 480 260"
          className="w-full h-full"
          role="img"
          aria-label="Enterprise API and DPP Tokenization Sequence Diagram"
        >
          <rect
            x="30"
            y="24"
            width="110"
            height="36"
            rx="10"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="85"
            y="46"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#242A33"
          >
            CRMBE CLIENT
          </text>
          <line x1="85" y1="60" x2="85" y2="232" stroke="#D5DCE4" strokeWidth="1.5" strokeDasharray="4 4" />

          <rect
            x="185"
            y="24"
            width="110"
            height="36"
            rx="10"
            fill="#FFFFFF"
            stroke="#5D89BA"
            strokeWidth="1.5"
          />
          <text
            x="240"
            y="46"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#3F6693"
          >
            API GATEWAY
          </text>
          <line x1="240" y1="60" x2="240" y2="232" stroke="#D5DCE4" strokeWidth="1.5" strokeDasharray="4 4" />

          <rect
            x="340"
            y="24"
            width="110"
            height="36"
            rx="10"
            fill="#FFFFFF"
            stroke="#7AA698"
            strokeWidth="1.5"
          />
          <text
            x="395"
            y="46"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#4A7568"
          >
            DPP VAULT
          </text>
          <line x1="395" y1="60" x2="395" y2="232" stroke="#D5DCE4" strokeWidth="1.5" strokeDasharray="4 4" />

          <line x1="85" y1="92" x2="232" y2="92" stroke="#5D89BA" strokeWidth="1.5" />
          <polygon points="232,88 240,92 232,96" fill="#5D89BA" />
          <text x="162" y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#242A33">
            1. REST/SOAP + SSO
          </text>

          <line x1="240" y1="136" x2="387" y2="136" stroke="#7AA698" strokeWidth="1.5" />
          <polygon points="387,132 395,136 387,140" fill="#7AA698" />
          <text x="318" y="128" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#242A33">
            2. PII Tokenize
          </text>

          <line x1="395" y1="180" x2="248" y2="180" stroke="#5F6976" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="248,176 240,180 248,184" fill="#5F6976" />
          <text x="318" y="172" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#5F6976">
            3. Tokenized Payload
          </text>

          <line x1="240" y1="216" x2="93" y2="216" stroke="#5F6976" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="93,212 85,216 93,220" fill="#5F6976" />
          <text x="162" y="208" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#5F6976">
            4. Validated SIT (200 OK)
          </text>
        </svg>
      );

    case 'terra':
    default:
      return (
        <svg
          viewBox="0 0 480 260"
          className="w-full h-full"
          role="img"
          aria-label="Hybrid-Cloud AI/ML Data Pattern and Denormalized Schema Blueprint"
        >
          <rect
            x="24"
            y="28"
            width="120"
            height="82"
            rx="12"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="84"
            y="56"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#5F6976"
          >
            ON-PREM DATA
          </text>
          <text x="84" y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#242A33">
            Hybrid Ingestion
          </text>

          <path d="M144 69 L186 69" stroke="#5D89BA" strokeWidth="1.5" />
          <polygon points="186,65 194,69 186,73" fill="#5D89BA" />

          <rect
            x="196"
            y="28"
            width="128"
            height="82"
            rx="12"
            fill="#FFFFFF"
            stroke="#5D89BA"
            strokeWidth="1.5"
          />
          <text
            x="260"
            y="56"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#3F6693"
          >
            AWS MLOPS
          </text>
          <text x="260" y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#242A33">
            TERRA Pipeline
          </text>

          <path d="M324 69 L356 69" stroke="#7AA698" strokeWidth="1.5" />
          <polygon points="356,65 364,69 356,73" fill="#7AA698" />

          <rect
            x="366"
            y="28"
            width="90"
            height="82"
            rx="12"
            fill="#FFFFFF"
            stroke="#7AA698"
            strokeWidth="1.5"
          />
          <text
            x="411"
            y="56"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#4A7568"
          >
            MODEL
          </text>
          <text x="411" y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#242A33">
            Inference
          </text>

          <rect
            x="24"
            y="142"
            width="432"
            height="90"
            rx="14"
            fill="#FFFFFF"
            stroke="#D5DCE4"
            strokeWidth="1.5"
          />
          <text
            x="44"
            y="168"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#242A33"
          >
            FITCHOICE MYSQL REFACTORING
          </text>
          <rect x="44" y="182" width="150" height="34" rx="8" fill="#FAF9F6" stroke="#EAE7E1" strokeWidth="1" />
          <text x="119" y="203" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#5F6976">
            Normalized Joins
          </text>

          <path d="M202 199 L246 199" stroke="#7AA698" strokeWidth="1.5" />
          <polygon points="246,195 254,199 246,203" fill="#7AA698" />

          <rect x="262" y="182" width="174" height="34" rx="8" fill="#F1F6F5" stroke="#7AA698" strokeWidth="1" />
          <text
            x="349"
            y="203"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="#4A7568"
          >
            -30% QUERY JOINS
          </text>
        </svg>
      );
  }
}
