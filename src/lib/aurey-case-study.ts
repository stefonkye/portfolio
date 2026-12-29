export const aureyCaseStudy = {
  metadataDescription: 'I built Aurey.app to help people reflect on everyday choices. Explore its AI memory, Alignment Reports and path from competition prototype to production.',
  personalities: [
    { name: 'Balanced', focus: 'A measured starting point for everyday reflection.' },
    { name: 'Reflective', focus: 'Makes room to examine a stated experience more closely.' },
    { name: 'Mentor', focus: 'Explores choices with a constructive, guiding tone.' },
    { name: 'Direct', focus: 'Keeps the observation concise and explicit.' },
    { name: 'Philosophical', focus: 'Connects concrete choices to values or meaning when the person raises them.' },
    { name: 'Comical', focus: 'Uses grounded humor while retaining the shared reflection safeguards.' },
  ],
  releaseSteps: [
    { title: 'Validate the change', detail: 'GitHub Actions runs backend checks on pull requests. Required checks protect the main branch.' },
    { title: 'Authorize a release', detail: 'Signed authorization binds the exact commit to an expiring request. Ed25519 verification and replay checks guard the release.' },
    { title: 'Activate under supervision', detail: 'The controller prepares an isolated Python environment for each commit and switches the active release under operator supervision.' },
    { title: 'Verify or restore', detail: 'The controller checks the service, local API and public HTTPS endpoint. If restart or verification fails, the controller can attempt to restore and recheck the previous release.' },
  ],
  milestones: [
    { date: 'December 9, 2026', title: 'Linux maintenance and recovery', detail: 'I applied operating-system updates, rebooted the server, checked firewall persistence and service recovery, and verified API health.' },
    { date: 'December 24, 2026', title: 'Supervised deployment and rollback', detail: 'The signed authorization dry run passed for 3f107c6. I supervised its deployment, verified health, then initiated rollback to 01df6702 and independently confirmed the restored release and API health.' },
    { date: 'December 28, 2026', title: 'Independent follow-up', detail: 'The restored release remained active four days later. The backend service and local and public health endpoints were healthy.' },
  ],
} satisfies {
  metadataDescription: string;
  personalities: readonly { name: string; focus: string }[];
  releaseSteps: readonly { title: string; detail: string }[];
  milestones: readonly { date: string; title: string; detail: string }[];
};