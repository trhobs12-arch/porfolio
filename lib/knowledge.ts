export type KnowledgeTopic = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  plain: string;
  technical: string;
  example: string;
  experience: string;
  steps: string[];
  terms: string[];
  sources: { label: string; href: string }[];
};

export const knowledgeTopics: KnowledgeTopic[] = [
  {
    slug: "certificates-pki", number: "01", title: "Digital Certificates & Public Key Infrastructure (PKI)",
    summary: "How digital identities and public keys are bound together and checked.",
    plain: "A digital certificate is like a digitally signed identity card for a website, person, device or service. It connects an identity to a public key. PKI is the set of trusted organizations, policies, software and processes that issue and validate those certificates.",
    technical: "An X.509 certificate contains fields such as subject, issuer, validity period, subject public key information, extensions and the issuer's digital signature. A relying party builds and validates a certification path to a trusted root, checking constraints, key usage, validity and applicable revocation information. A certificate does not contain its matching private key; private key protection is essential.",
    example: "When a browser connects to a secure site, it checks the presented certificate's name and validity, then verifies that it chains to a root CA trusted by the device or browser.",
    experience: "My professional experience includes digital certificate and PKI product implementation, requirements analysis, technical validation, testing and customer support. The explanation above describes general PKI concepts.",
    steps: ["Identity and public key", "Certificate issued by a CA", "Path checked to a trusted root"], terms: ["X.509", "CA", "Trust chain", "Private key"],
    sources: [{ label: "RFC 5280: PKIX Certificate and CRL Profile", href: "https://www.rfc-editor.org/rfc/rfc5280" }],
  },
  {
    slug: "ssl-tls", number: "02", title: "SSL/TLS Certificates",
    summary: "How certificates support authenticated, encrypted connections to websites and services.",
    plain: "A server certificate helps a client confirm it is talking to the intended service. During a TLS connection, the certificate is checked as part of setting up an encrypted channel. Modern systems use TLS; SSL is an older, deprecated name that remains common in everyday product terminology.",
    technical: "For a typical server-authenticated TLS handshake, the server presents its certificate chain and proves possession of the corresponding private key. The client validates the chain, name, time validity and policy before completing key establishment. TLS then protects application data in transit for confidentiality and integrity, subject to sound configuration and endpoint security.",
    example: "For a company portal, a certificate issued for the portal's DNS name is installed at the web server or a TLS-terminating load balancer. Renewal and deployment should be coordinated to avoid expiry or mismatched names.",
    experience: "My work has included SSL/TLS certificate workflows, product implementation, API testing and technical troubleshooting. This general overview does not describe a specific customer deployment.",
    steps: ["Client requests a connection", "Server presents certificate", "Client validates identity and TLS is established"], terms: ["TLS", "Hostname", "Certificate chain", "Handshake"],
    sources: [{ label: "RFC 9846: TLS 1.3", href: "https://www.rfc-editor.org/rfc/rfc9846" }, { label: "RFC 5280: PKIX Certificate and CRL Profile", href: "https://www.rfc-editor.org/rfc/rfc5280" }],
  },
  {
    slug: "smime-email-security", number: "03", title: "S/MIME & Email Security",
    summary: "Certificate-based signing and encryption for email messages.",
    plain: "S/MIME lets compatible email clients use certificates to digitally sign messages and encrypt their contents. A signature helps recipients verify who signed a message and whether it changed. Encryption is used to keep message content readable only to intended recipients who hold the required private keys.",
    technical: "S/MIME defines MIME security services using CMS structures and X.509 certificates. A signed message carries a signature verifiable with the signer's public key. For enveloped data, content is encrypted and recipient-specific key material enables each recipient to decrypt. Certificate discovery, trust validation, key custody, client interoperability and recovery policies affect deployment.",
    example: "A sender signs a message with their private key. Recipients validate the signature against the sender's certificate. To send encrypted mail, the sender needs each recipient's suitable public certificate; recipients decrypt using their own protected private keys.",
    experience: "My experience includes S/MIME product and enrollment workflows, integration coordination, testing and customer support. These are general S/MIME behaviors, not a claim of authorship of the standard.",
    steps: ["Obtain and validate user certificates", "Sign with sender's private key", "Encrypt for recipients' public keys"], terms: ["CMS", "Signing", "Encryption", "Certificate enrollment"],
    sources: [{ label: "RFC 8551: S/MIME Version 4.0 Message Specification", href: "https://www.rfc-editor.org/rfc/rfc8551" }],
  },
  {
    slug: "certificate-lifecycle", number: "04", title: "Certificate Lifecycle Management (CLM)",
    summary: "The operational practices and tooling used to manage certificates over time.",
    plain: "Organizations may have certificates across many services and teams. CLM helps make them visible and manageable, from request and approval through deployment, renewal and retirement. Good processes reduce avoidable outages and help teams understand ownership and upcoming work.",
    technical: "A CLM capability can include inventory and discovery, ownership metadata, policy-driven request and approval, enrollment, deployment integrations, expiry monitoring, renewal, revocation and audit records. Coverage depends on integrations and governance; automation should account for key generation and custody, validation methods, change control, rollback and monitoring.",
    example: "An inventory flags a certificate nearing expiry, identifies its service owner and starts an approved renewal workflow. The renewed certificate is validated, deployed to the correct endpoint, and monitored after the change.",
    experience: "My professional work includes CLM product implementation and integration support, requirements gathering, workflow validation, testing, documentation and UAT support.",
    steps: ["Discover and assign ownership", "Request, approve and issue", "Deploy, monitor, renew or retire"], terms: ["Inventory", "Renewal", "Revocation", "Governance"],
    sources: [{ label: "RFC 5280: PKIX Certificate and CRL Profile", href: "https://www.rfc-editor.org/rfc/rfc5280" }],
  },
  {
    slug: "api-certificate-integration", number: "05", title: "API & Certificate Integration (REST, SOAP and ACME)",
    summary: "Connecting applications to certificate services through documented interfaces and automation protocols.",
    plain: "An API lets one system request information or actions from another in a defined way. Certificate integrations can support tasks such as submitting a request, checking status or retrieving issued material. REST and SOAP are different interface styles; ACME is a protocol designed to automate certificate management between clients and certificate authorities.",
    technical: "REST APIs commonly expose resource-oriented HTTP endpoints and representations such as JSON. SOAP uses XML-based messages and service contracts, often over HTTP. ACME uses authenticated protocol messages and challenge-response validation to automate account and certificate orders. Integrations should handle authentication, authorization, request validation, asynchronous status, errors, retries, idempotency and sensitive key material safely.",
    example: "A service can submit a certificate order, poll or receive status updates, validate the response, then deploy the certificate through an approved workflow. With ACME, a client proves control of an identifier using a supported challenge before issuance can proceed.",
    experience: "My experience includes REST and SOAP API integration coordination, request and response testing, requirements analysis, troubleshooting and technical documentation. ACME is included here as general technical knowledge; it is not presented as a specific project accomplishment.",
    steps: ["Authenticate and submit a request", "Validate and track the response", "Deploy and monitor through controlled workflows"], terms: ["REST", "SOAP", "ACME", "OAuth 2.0"],
    sources: [{ label: "RFC 8555: ACME", href: "https://www.rfc-editor.org/rfc/rfc8555" }],
  },
];
