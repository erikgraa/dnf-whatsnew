// Content summarised from Red Hat release notes (RHEL 9.x, OpenShift Virtualization via openshift/openshift-docs).
// Snippets are illustrative: test before using in production.
const RN = v => `https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/${v}_release_notes/overview`;
const VN = (v, b = v) => `https://github.com/openshift/openshift-docs/blob/enterprise-${b}/virt/release_notes/virt-${v.replace(".", "-")}-release-notes.adoc`;
const RN10 = v => `https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/${v}_release_notes/overview`;
const DATES = "https://access.redhat.com/articles/3078";
const LIFE = "https://access.redhat.com/support/policy/updates/errata";
const WIKI = "https://en.wikipedia.org/wiki/Red_Hat_Enterprise_Linux";
const KV = "https://kubevirt.io/";
const VIRTCTL = "https://kubevirt.io/user-guide/user_workloads/virtctl_client_tool/";
const VN413 = VN("4.13").replace("release_notes/", "");
const RH103 = "https://www.redhat.com/en/blog/introducing-red-hat-enterprise-linux-103-and-99";
// What each major release removed compared to the one before (used for the upgrade planner and deprecations page).
const CONS10 = "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/considerations_in_adopting_rhel_10/index";
const CONS9 = "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/considerations_in_adopting_rhel_9/index";

const RN8 = v => `https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/${v}_release_notes/overview`;
const RHEL8 = {
  blurb: "RHEL 8 (codename Ootpa) shipped in May 2019, built on Fedora 28 and the 4.18 kernel, which it keeps for its whole life. 8.10 (May 2024) is the final minor release. Full support has ended, but maintenance runs to May 2029, and an extended-life add-on goes further.",
  quiz: [
    { q: "What is the codename of RHEL 8?",
      answer: "Ootpa",
      wrong: ["Maipo", "Santiago", "Plow"],
      explain: "Ootpa was a tribute to Larry Troan, whose son Erik Troan was Red Hat's first head engineer.",
      source: "https://access.redhat.com/articles/3078" },
    { q: "Which kernel series does RHEL 8 use?",
      answer: "4.18",
      wrong: ["3.10", "5.14", "6.12"],
      explain: "Every RHEL 8 minor release uses a 4.18.0-based kernel, with fixes and features backported by Red Hat.",
      source: "https://access.redhat.com/articles/3078" },
    { q: "Which tool does RHEL 8 provide for working with containers instead of Docker?",
      answer: "Podman (with Buildah and Skopeo)",
      wrong: ["Docker Engine from AppStream", "LXC", "systemd-nspawn only"],
      explain: "The 8.0 release notes say Docker is not included and point to podman, buildah, skopeo and runc.",
      source: RN8("8.0") },
    { q: "Which packet filtering framework replaced iptables as the default in RHEL 8?",
      answer: "nftables",
      wrong: ["ipchains", "pf", "ebtables"],
      explain: "firewalld also uses nftables as its default backend in RHEL 8.",
      source: RN8("8.0") },
    { q: "Which is the final RHEL 8 minor release?",
      answer: "8.10",
      wrong: ["8.8", "8.9", "8.11"],
      explain: "Red Hat's life cycle page states that RHEL 8.10 is the final RHEL 8 release.",
      source: "https://access.redhat.com/support/policy/updates/errata" },
    { q: "On a fresh RHEL 8 system, which of these commands is not provided?",
      answer: "The unversioned python command",
      wrong: ["python3", "dnf", "nft"],
      explain: "RHEL 8 ships Python 3.6 but no unversioned /usr/bin/python; you choose python3 or python2 explicitly.",
      source: RN8("8.0") },
  ],
  tidbits: [
    { emoji: "🧬", title: "Where the name Ootpa comes from",
      text: "Ootpa was a tribute to Larry Troan. His son Eric Troan was Red Hat's first head engineer and used the username ewt, so Larry became \"ewt's pa\".",
      source: "https://en.wikipedia.org/wiki/Red_Hat_Enterprise_Linux" },
    { emoji: "🐧", title: "One kernel version for ten years",
      text: "RHEL 8.0 shipped kernel 4.18.0-80 and 8.10 ships 4.18.0-553. The upstream version number stayed at 4.18 while Red Hat backported fixes and hardware support.",
      source: "https://access.redhat.com/articles/3078" },
    { emoji: "📦", title: "Universal Base Images arrived with 8.0",
      text: "UBIs are freely redistributable RHEL-based container images that you can use even if you are not a Red Hat customer.",
      source: RN8("8.0") },
    { emoji: "🖥️", title: "Wayland by default",
      text: "RHEL 8.0 made Wayland the default display server for the GNOME session and GNOME Display Manager. X.Org stayed available.",
      source: RN8("8.0") },
    { emoji: "🌊", title: "Applications on their own schedules",
      text: "RHEL 8 introduced Application Streams, offering multiple versions of software without changing the core system components.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.6.adoc" },
    { emoji: "📦", title: "YUM under new management",
      text: "RHEL 8's YUM version 4 is based on DNF technology. The familiar yum command still works.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.4.adoc" },
    { emoji: "⏺️", title: "Replaying terminal sessions",
      text: "RHEL 8 can record selected users' terminal sessions and play them back in the web console or with tlog-play. Graphical desktop and Cockpit terminal sessions are not recorded.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.4.adoc" },
    { emoji: "🖼️", title: "Build your own images",
      text: "Image builder creates customized RHEL images from RPMs for multiple deployment targets.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.1.adoc" },
    { emoji: "💾", title: "Firmware updates in GNOME",
      text: "RHEL 8 added system firmware updates to GNOME Software using fwupd.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/_index.adoc" },
    { emoji: "🗜️", title: "Making room with VDO",
      text: "The Virtual Data Optimizer saves storage space using volume-level compression and deduplication.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.1.adoc" },
    { emoji: "🤖", title: "System roles across releases",
      text: "RHEL System Roles provide Ansible roles for tasks like networking and time synchronization. They can manage systems running RHEL 7 and later.",
      source: "https://github.com/RedHatGov/redhatgov.github.io/blob/3cda4784cd49c91037a53ba99283420e1bd4846e/content/workshops/rhel_8/exercise1.9.adoc" },
  ],
  releases: [
    {
      version: "8.0", date: "2019-05-07",
      meta: [["Kernel", "4.18.0-80"], ["Base", "Fedora 28"], ["systemd", "239"], ["GNOME", "3.28"]],
      theme: "A new foundation: BaseOS and AppStream, dnf, and a container toolset without Docker.",
      features: [
        { title: "BaseOS and AppStream repositories with modules", area: "Management", status: "GA",
          why: "Core OS packages and fast-moving applications are separated, and modules let several major versions of a component be available to install.",
          shell: `dnf module list postgresql
sudo dnf module install postgresql:10/server`,
          ansible: `- name: Install PostgreSQL 10 from its module stream
  ansible.builtin.dnf:
    name: "@postgresql:10/server"
    state: present`,
          note: "Which streams exist depends on the minor release and your subscription.",
          source: RN8("8.0") },
        { title: "yum is now based on DNF", area: "Management", status: "GA",
          why: "The yum command now runs DNF, which adds support for modular content, better performance, and a stable API for tools.",
          shell: `sudo dnf install -y httpd
dnf history`,
          ansible: `- name: Install Apache HTTP Server
  ansible.builtin.dnf:
    name: httpd
    state: present`,
          source: RN8("8.0") },
        { title: "Podman, Buildah and Skopeo replace Docker", area: "Containers", status: "GA",
          why: "You run, build and copy container images with daemonless tools. Docker itself is not included in RHEL 8.0.",
          shell: `sudo dnf module install container-tools
podman run --rm registry.access.redhat.com/ubi8/ubi cat /etc/os-release
skopeo inspect docker://registry.access.redhat.com/ubi8/ubi`,
          note: "Rootless containers were a Technology Preview in 8.0. Podman itself was fully supported.",
          source: RN8("8.0") },
        { title: "System-wide cryptographic policies", area: "Security", status: "GA",
          why: "One command sets the allowed algorithms for TLS, IPsec, SSH, DNSSEC and Kerberos across the system, instead of editing each service.",
          shell: `update-crypto-policies --show
sudo update-crypto-policies --set FUTURE`,
          note: "The 8.0 policies are DEFAULT, LEGACY, FUTURE and FIPS. A reboot or service restart is needed for running services to pick up changes.",
          source: RN8("8.0") },
        { title: "nftables replaces iptables; firewalld uses it", area: "Networking", status: "GA",
          why: "The kernel packet filter framework behind firewalld is now nftables, which is the default packet filtering facility in RHEL 8.",
          shell: `grep -i '^FirewallBackend' /etc/firewalld/firewalld.conf
sudo nft list ruleset`,
          source: RN8("8.0") },
        { title: "Web console (Cockpit)", area: "Management", status: "GA",
          why: "A browser-based admin interface for services, storage, networking and virtual machines. It is in the default repositories.",
          shell: `sudo dnf install cockpit
sudo systemctl enable --now cockpit.socket
# browse to https://<host>:9090`,
          ansible: `- name: Enable the web console
  ansible.builtin.systemd:
    name: cockpit.socket
    enabled: true
    state: started`,
          source: RN8("8.0") },
        { title: "Python 3.6 by default, no unversioned python", area: "Developers", status: "GA",
          why: "Python 3 is the default implementation, but the unversioned python command is not shipped and python3 may not be installed by default.",
          shell: `sudo dnf install python3
# Optional: point the unversioned name at Python 3
sudo alternatives --set python /usr/bin/python3`,
          note: "Python 2.7 is available as python2 with a shorter life cycle.",
          source: RN8("8.0") },
        { title: "Stratis storage manager", area: "Storage", status: "Tech Preview",
          why: "Stratis manages pools of storage and file systems on top of them, with snapshots, thin provisioning and automatic growth.",
          shell: `sudo dnf install stratisd stratis-cli
sudo systemctl enable --now stratisd
sudo stratis pool create pool1 /dev/sdb
sudo stratis filesystem create pool1 fs1
stratis filesystem list`,
          note: "Technology Preview in 8.0. Check the device path with stratis filesystem list before mounting; the path under /dev/stratis was introduced after 8.0.",
          source: RN8("8.0") },
        { title: "Image Builder", area: "Image builder", status: "GA",
          why: "You can create customized system images in several formats, including images for cloud providers.",
          shell: `sudo dnf install lorax-composer composer-cli
sudo systemctl enable --now lorax-composer.socket
composer-cli compose types`,
          note: "In 8.0 the backend is lorax-composer. It was replaced by osbuild-composer in 8.3.",
          source: RN8("8.0") },
      ],
    },
    {
      version: "8.1", date: "2019-11-05",
      meta: [["Kernel", "4.18.0-147"], ["Errata", "RHBA-2019:3543"]],
      theme: "Live patching, container SELinux tooling and the first system role for storage.",
      features: [
        { title: "Kernel live patching (kpatch)", area: "Kernel", status: "GA",
          why: "Critical and Important kernel CVE fixes can be applied to the running kernel without a reboot.",
          shell: `sudo kpatch list`,
          note: "Live patches are delivered as kpatch-patch packages for selected minor-release streams covered by Extended Update Support.",
          source: RN8("8.1") },
        { title: "udica: SELinux policies for containers", area: "Security", status: "GA",
          why: "udica generates a tailored SELinux policy for a container based on what storage, devices and network it uses, instead of a broad one-size-fits-all policy.",
          shell: `sudo dnf install udica
podman inspect -l | sudo udica my_container
# Follow the semodule command that udica prints, then:
podman run --security-opt label=type:my_container.process ...`,
          source: RN8("8.1") },
        { title: "BCC tools for eBPF tracing", area: "Kernel", status: "GA",
          why: "BCC tools let you trace what the kernel and applications are doing, with low overhead, using eBPF.",
          shell: `sudo dnf install bcc-tools
sudo /usr/share/bcc/tools/execsnoop`,
          note: "Fully supported on AMD and Intel 64-bit. A Technology Preview on other architectures. bpftrace and XDP were Technology Previews in 8.1.",
          source: RN8("8.1") },
        { title: "Storage system role", area: "Storage", status: "GA",
          why: "You describe disks and file systems in an Ansible playbook and the role creates them consistently across hosts.",
          ansible: `- hosts: all
  roles:
    - rhel-system-roles.storage
  vars:
    storage_volumes:
      - name: data
        type: disk
        disks: [sdb]
        fs_type: xfs
        mount_point: /data`,
          note: "Role names are rhel-system-roles.<name> on 8.1. Test on a spare disk: the role can reformat devices.",
          source: RN8("8.1") },
        { title: "IdM Healthcheck", area: "Identity", status: "GA",
          why: "A command-line tool that checks the health of an Identity Management environment and reports problems.",
          shell: `sudo dnf install ipa-healthcheck
sudo ipa-healthcheck --failures-only`,
          source: RN8("8.1") },
        { title: "New module streams: Node.js 12, PHP 7.3, Ruby 2.6, nginx 1.16", area: "Developers", status: "GA",
          why: "Newer language runtimes and web server versions can be installed side by side with the older streams.",
          shell: `sudo dnf module install nodejs:12`,
          ansible: `- name: Install Node.js 12 module stream
  ansible.builtin.dnf:
    name: "@nodejs:12"
    state: present`,
          source: RN8("8.1") },
      ],
    },
    {
      version: "8.2", date: "2020-04-28",
      meta: [["Kernel", "4.18.0-193"], ["Errata", "RHBA-2020:1758"]],
      theme: "Register at install time, customizable crypto policies and a redesigned web console.",
      features: [
        { title: "Register and install from the CDN in the installer", area: "Management", status: "GA",
          why: "The installer can register the system, attach subscriptions, and pull packages from Red Hat's CDN, optionally registering with Insights, in both GUI and Kickstart installs.",
          shell: `# Kickstart
rhsm --organization="<org-id>" --activation-key="<key>" --connect-to-insights`,
          note: "Check the Kickstart reference for your minor release for the full set of rhsm options.",
          source: RN8("8.2") },
        { title: "Customizable system-wide crypto policies", area: "Security", status: "GA",
          why: "You can define a complete policy or change just a few values, rather than being limited to the four built-in policies.",
          shell: `sudo cp /usr/share/crypto-policies/policies/DEFAULT.pol /etc/crypto-policies/policies/MYPOLICY.pol
# Edit MYPOLICY.pol, then:
sudo update-crypto-policies --set MYPOLICY`,
          source: RN8("8.2") },
        { title: "OpenSCAP profile for the ACSC Essential Eight", area: "Security", status: "GA",
          why: "SCAP Security Guide gains a profile for the Australian Cyber Security Centre Essential Eight Maturity Model, so you can scan against it.",
          shell: `sudo dnf install openscap-scanner scap-security-guide
sudo oscap xccdf eval --profile e8 --report e8-report.html \\
  /usr/share/xml/scap/ssg/content/ssg-rhel8-ds.xml`,
          source: RN8("8.2") },
        { title: "Web console redesign and session timeout", area: "Management", status: "GA",
          why: "The web console moves to the PatternFly 4 design, and an idle session timeout improves security.",
          shell: `sudo tee -a /etc/cockpit/cockpit.conf >/dev/null <<'EOF'
[Session]
IdleTimeout=15
EOF`,
          note: "IdleTimeout is in minutes. If cockpit.conf already has a [Session] section, add the line there instead. Restart is not needed for new sessions.",
          source: RN8("8.2") },
        { title: "Python 3.8 and Maven 3.6 module streams", area: "Developers", status: "GA",
          why: "Newer Python and Maven versions are available without replacing the default python3.",
          shell: `sudo dnf module install python38
python3.8 --version`,
          source: RN8("8.2") },
      ],
    },
    {
      version: "8.3", date: "2020-11-03",
      meta: [["Kernel", "4.18.0-240"], ["Errata", "RHBA-2020:4495"]],
      theme: "RHEL for Edge, a new image builder backend, and Ansible roles for disk-unlock automation.",
      features: [
        { title: "RHEL for Edge", area: "Image builder", status: "GA",
          why: "You compose an rpm-ostree image with Image Builder and install it on edge devices. Updates are atomic, with health checks and rollback.",
          shell: `composer-cli blueprints push my-edge.toml
composer-cli compose start-ostree --ref rhel/8/x86_64/edge my-edge rhel-edge-commit
composer-cli compose status`,
          note: "my-edge.toml is a blueprint you write. Options differ between minor releases, so check the Image Builder docs for your version.",
          source: RN8("8.3") },
        { title: "Image Builder gets a more reliable backend and cloud push", area: "Image builder", status: "GA",
          why: "Image Builder is rebuilt on a new backend, and the web console can push images straight to clouds.",
          shell: `sudo dnf install osbuild-composer composer-cli cockpit-composer
sudo systemctl enable --now osbuild-composer.socket cockpit.socket`,
          source: RN8("8.3") },
        { title: "Ansible roles for Clevis/Tang and logging", area: "Security", status: "GA",
          why: "Policy-Based Decryption lets encrypted disks unlock automatically on a trusted network. The new roles automate setting up Tang servers and Clevis clients, and rsyslog logging.",
          ansible: `- hosts: tang_servers
  roles:
    - rhel-system-roles.nbde_server`,
          note: "Role names are rhel-system-roles.<name> on 8.3. Clients use nbde_client with a list of Tang servers.",
          source: RN8("8.3") },
        { title: "AD-SUPPORT crypto sub-policy for RC4", area: "Identity", status: "GA",
          why: "RC4 is deprecated, but older Active Directory trusts may still need it. A sub-policy turns it back on in a controlled way.",
          shell: `sudo update-crypto-policies --set DEFAULT:AD-SUPPORT`,
          note: "Enable only if you really need RC4 with AD.",
          source: RN8("8.3") },
        { title: "New HIPAA and CIS profiles", area: "Security", status: "GA",
          why: "scap-security-guide 0.1.50 adds a HIPAA profile and one aligned with the CIS RHEL 7 Benchmark v2.2.0.",
          shell: `sudo oscap xccdf eval --profile hipaa --report hipaa.html \\
  /usr/share/xml/scap/ssg/content/ssg-rhel8-ds.xml`,
          source: RN8("8.3") },
        { title: "New module streams: Node.js 14, PHP 7.4, Ruby 2.7, nginx 1.18", area: "Developers", status: "GA",
          why: "Newer runtimes arrive as additional streams that you opt into.",
          shell: `sudo dnf module install nodejs:14`,
          source: RN8("8.3") },
      ],
    },
    {
      version: "8.4", date: "2021-05-18",
      meta: [["Kernel", "4.18.0-305"], ["Errata", "RHBA-2021:1569"]],
      theme: "Declarative networking with Nmstate, easier live patching, and new compliance profiles.",
      features: [
        { title: "Nmstate fully supported", area: "Networking", status: "GA",
          why: "You describe the desired network state in YAML and nmstatectl applies it, with rollback if the change breaks connectivity.",
          shell: `sudo dnf install nmstate
nmstatectl show ens3
cat > static.yml <<'EOF'
interfaces:
  - name: ens3
    type: ethernet
    state: up
    ipv4:
      enabled: true
      dhcp: false
      address:
        - ip: 192.0.2.10
          prefix-length: 24
EOF
sudo nmstatectl apply static.yml`,
          note: "Adjust the interface name and address first. Applying this to your only network interface over SSH can lock you out.",
          source: RN8("8.4") },
        { title: "kpatch-dnf plugin for live patch subscription", area: "Kernel", status: "GA",
          why: "The plugin subscribes a system to live patches for its current and future kernels automatically.",
          shell: `sudo dnf install kpatch-dnf
sudo dnf kpatch auto`,
          source: RN8("8.4") },
        { title: "New module streams: Python 3.9, PostgreSQL 13, MariaDB 10.5, Redis 6", area: "Developers", status: "GA",
          why: "Newer database and language versions are available as streams alongside the existing ones.",
          shell: `sudo dnf module install postgresql:13/server`,
          ansible: `- name: Install PostgreSQL 13 server stream
  ansible.builtin.dnf:
    name: "@postgresql:13/server"
    state: present`,
          source: RN8("8.4") },
        { title: "ANSSI-BP-028 and updated STIG profiles", area: "Security", status: "GA",
          why: "scap-security-guide adds ANSSI-BP-028 Minimal, Intermediary and Enhanced profiles and updates the DISA STIG profile.",
          shell: `sudo oscap xccdf eval --profile anssi_bp28_enhanced --report anssi.html \\
  /usr/share/xml/scap/ssg/content/ssg-rhel8-ds.xml`,
          source: RN8("8.4") },
        { title: "IPsec VPN: TCP encapsulation in Libreswan", area: "Networking", status: "GA",
          why: "Libreswan can carry IPsec over TCP, which helps where UDP is blocked. Security labels for IKEv2 are also supported.",
          source: RN8("8.4") },
      ],
    },
    {
      version: "8.5", date: "2021-11-09",
      meta: [["Kernel", "4.18.0-348"], ["Errata", "RHBA-2021:4352"]],
      theme: "Firewall policies, a VPN system role, and more control over images and crypto policies.",
      features: [
        { title: "firewalld forwarding and policies between zones", area: "Networking", status: "GA",
          why: "You can allow forwarding within a zone and filter traffic forwarded between zones with policies.",
          shell: `sudo firewall-cmd --permanent --new-policy=int-to-ext
sudo firewall-cmd --permanent --policy=int-to-ext --add-ingress-zone=internal
sudo firewall-cmd --permanent --policy=int-to-ext --add-egress-zone=external
sudo firewall-cmd --permanent --policy=int-to-ext --set-target=ACCEPT
sudo firewall-cmd --reload`,
          note: "Assumes zones named internal and external already exist on the host.",
          source: RN8("8.5") },
        { title: "VPN system role", area: "Networking", status: "GA",
          why: "It sets up IPsec tunnels with sensible settings across many hosts from one playbook.",
          ansible: `- hosts: managed_node1, managed_node2
  roles:
    - rhel-system-roles.vpn
  vars:
    vpn_connections:
      - hosts:
          managed_node1:
          managed_node2:`,
          note: "Role names are rhel-system-roles.<name> on 8.5. This sets up a host-to-host connection with default settings.",
          source: RN8("8.5") },
        { title: "Image Builder: filesystem customization and installer images", area: "Image builder", status: "GA",
          why: "Blueprints can define the filesystem layout, you can override official repositories, and you can build bootable installer images.",
          shell: `# Add to your blueprint, then push it
cat >> my-blueprint.toml <<'EOF'

[[customizations.filesystem]]
mountpoint = "/var"
size = 2147483648
EOF
composer-cli blueprints push my-blueprint.toml`,
          note: "Size is in bytes on 8.5.",
          source: RN8("8.5") },
        { title: "Crypto policies: scopes and wildcards", area: "Security", status: "GA",
          why: "Custom policies can set different algorithms for different back ends and use wildcards, so one policy can be both strict and compatible.",
          source: RN8("8.5") },
        { title: "OpenJDK 17, Node.js 16 and Ruby 3.0", area: "Developers", status: "GA",
          why: "Newer Java and runtimes are available in AppStream.",
          shell: `sudo dnf install java-17-openjdk-devel
sudo dnf module install nodejs:16`,
          source: RN8("8.5") },
      ],
    },
    {
      version: "8.6", date: "2022-05-10",
      meta: [["Kernel", "4.18.0-372"], ["Errata", "RHBA-2022:1984"]],
      theme: "The first release that documents upgrading from RHEL 8 to RHEL 9.",
      features: [
        { title: "In-place upgrade from RHEL 8 to RHEL 9", area: "Upgrades", status: "GA",
          why: "The Leapp utility upgrades an existing RHEL 8 system to RHEL 9, with a pre-upgrade report first.",
          shell: `sudo dnf install leapp-upgrade
sudo leapp preupgrade
# Review /var/log/leapp/leapp-report.txt, fix inhibitors, then:
sudo leapp upgrade
sudo reboot`,
          note: "Only supported upgrade paths work. See Red Hat's supported in-place upgrade paths page. Back up first.",
          source: RN8("8.6") },
        { title: "fapolicyd 1.1 with rules.d and trust.d", area: "Security", status: "GA",
          why: "The application allowlisting framework gets drop-in rule and trust directories and a new rule generator.",
          shell: `sudo dnf install fapolicyd
sudo systemctl enable --now fapolicyd
sudo fapolicyd-cli --list`,
          source: RN8("8.6") },
        { title: "OpenSSH drop-in configuration files", area: "Security", status: "GA",
          why: "You can put sshd settings in separate files rather than editing the main sshd_config.",
          shell: `echo 'PasswordAuthentication no' | sudo tee /etc/ssh/sshd_config.d/50-local.conf
sudo sshd -t && sudo systemctl reload sshd`,
          ansible: `- name: Disable password authentication via drop-in
  ansible.builtin.copy:
    dest: /etc/ssh/sshd_config.d/50-local.conf
    content: "PasswordAuthentication no\\n"
    mode: "0600"
    validate: "sshd -t -f %s"
  notify: Reload sshd`,
          note: "The first value seen for a setting wins in sshd, so a lower-numbered file can be overridden by an earlier one. The handler is not shown.",
          source: RN8("8.6") },
        { title: "PHP 8.0 and Perl 5.32 module streams", area: "Developers", status: "GA",
          why: "Newer PHP and Perl arrive as streams.",
          shell: `sudo dnf module reset php
sudo dnf module enable php:8.0
sudo dnf install php`,
          note: "Reset the stream first if another PHP stream is already enabled.",
          source: RN8("8.6") },
        { title: "ansible-freeipa on Automation Hub", area: "Identity", status: "GA",
          why: "The ansible-freeipa roles and modules for IdM are published to Ansible Automation Hub, so updates arrive faster than with the RPM.",
          source: RN8("8.6") },
      ],
    },
    {
      version: "8.7", date: "2022-11-09",
      meta: [["Kernel", "4.18.0-425.3.1"], ["Errata", "RHBA-2022:7677"]],
      theme: "Sign-in with external identity providers (preview) and image builder expansion.",
      features: [
        { title: "IdM sign-in through external identity providers", area: "Identity", status: "Tech Preview",
          why: "Users authenticate at an external IdP using the OAuth 2 device flow and then get Kerberos single sign-on in IdM.",
          shell: `# On an IdM server
ipa idp-add my-idp --provider keycloak --org main \\
  --base-url keycloak.example.com:8443/auth --client-id my-client
ipa user-mod alice --user-auth-type=idp --idp my-idp --idp-user-id alice@example.com`,
          note: "Technology Preview in 8.7, fully supported in 8.10. Provider values depend on your IdP.",
          source: RN8("8.7") },
        { title: "Image builder: GCP upload, /boot and registry push", area: "Image builder", status: "GA",
          why: "On-premise image builder can upload images to Google Cloud, customize /boot, and push container images directly to a registry.",
          source: RN8("8.7") },
        { title: "CIS 2.0.0 and DISA STIG profiles", area: "Security", status: "GA",
          why: "The CIS profiles follow CIS RHEL 8 Benchmark 2.0.0 and the DISA STIG profile is better aligned, so fewer findings remain after remediation.",
          shell: `sudo oscap xccdf eval --profile cis_server_l1 --report cis.html \\
  /usr/share/xml/scap/ssg/content/ssg-rhel8-ds.xml`,
          source: RN8("8.7") },
        { title: "Node.js 18, Ruby 3.1 and Mercurial 6.2", area: "Developers", status: "GA",
          why: "New streams for runtimes and version control.",
          shell: `sudo dnf module install nodejs:18`,
          source: RN8("8.7") },
        { title: "GCC Toolset 12", area: "Developers", status: "GA",
          why: "A recent compiler toolchain you can use without replacing the system GCC.",
          shell: `sudo dnf install gcc-toolset-12
scl enable gcc-toolset-12 bash`,
          source: RN8("8.7") },
      ],
    },
    {
      version: "8.8", date: "2023-05-16",
      meta: [["Kernel", "4.18.0-477.10.1"], ["Errata", "RHBA-2023:2946"]],
      theme: "FIPS 140-3 settings, Quadlet preview for containers, and more container tooling.",
      features: [
        { title: "FIPS settings aligned with FIPS 140-3", area: "Security", status: "GA",
          why: "The kernel FIPS mode settings follow FIPS 140-3, which makes many algorithms, functions and cipher suites stricter.",
          shell: `sudo fips-mode-setup --enable
sudo reboot
fips-mode-setup --check`,
          note: "Red Hat recommends enabling FIPS mode at install time rather than switching an existing system.",
          source: RN8("8.8") },
        { title: "Podman Quadlet", area: "Containers", status: "Tech Preview",
          why: "You describe a container in a small unit-style file and systemd runs it as a service.",
          shell: `sudo tee /etc/containers/systemd/web.container >/dev/null <<'EOF'
[Container]
Image=registry.access.redhat.com/ubi8/httpd-24
PublishPort=8080:8080

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl start web.service`,
          note: "Technology Preview in 8.8. The image and port are examples.",
          source: RN8("8.8") },
        { title: "Python 3.11, nginx 1.22 and PostgreSQL 15", area: "Developers", status: "GA",
          why: "Newer versions of Python and common services are available as application streams.",
          shell: `sudo dnf install python3.11
sudo dnf module install postgresql:15/server`,
          source: RN8("8.8") },
        { title: "Re-enable SHA-1 with a crypto sub-policy", area: "Security", status: "GA",
          why: "The web console can apply sub-policies such as DEFAULT:SHA1 so that legacy peers keep working in a controlled way.",
          shell: `sudo update-crypto-policies --set DEFAULT:SHA1`,
          note: "Weakens security. Use only where an older system requires it.",
          source: RN8("8.8") },
        { title: "Image builder blueprints in the web console", area: "Image builder", status: "GA",
          why: "The web console has a new way to create blueprints and images, and the Simplified Installer image type for RHEL for Edge is available there.",
          source: RN8("8.8") },
      ],
    },
    {
      version: "8.9", date: "2023-11-14",
      meta: [["Kernel", "4.18.0-513.5.1"], ["Errata", "RHBA-2023:7073"]],
      theme: "Newer Java and Node.js, a new compiler toolset and smoother upgrades.",
      features: [
        { title: "OpenJDK 21", area: "Developers", status: "GA",
          why: "The current long-term-support Java version is available alongside Java 8, 11 and 17.",
          shell: `sudo dnf install java-21-openjdk-devel`,
          source: RN8("8.9") },
        { title: "Node.js 20", area: "Developers", status: "GA",
          why: "A new module stream with a newer Node.js.",
          shell: `sudo dnf module install nodejs:20`,
          ansible: `- name: Install Node.js 20 module stream
  ansible.builtin.dnf:
    name: "@nodejs:20"
    state: present`,
          source: RN8("8.9") },
        { title: "GCC Toolset 13", area: "Developers", status: "GA",
          why: "A new compiler toolset with a recent GCC.",
          shell: `sudo dnf install gcc-toolset-13
scl enable gcc-toolset-13 bash`,
          source: RN8("8.9") },
        { title: "OpenSCAP 1.3.8 and ANSSI-BP-028 v2.0 profiles", area: "Security", status: "GA",
          why: "Compliance scanning gets a newer OpenSCAP and updated ANSSI profiles.",
          shell: `oscap --version`,
          source: RN8("8.9") },
        { title: "Easier RHEL 7 to RHEL 8 in-place upgrades", area: "Upgrades", status: "GA",
          why: "Less disk space is needed on XFS systems formatted with ftype=0, upgrade images size themselves, and third-party drivers can be handled with custom actors.",
          source: RN8("8.9") },
        { title: "Image builder: UEFI boot for AWS AMIs", area: "Image builder", status: "GA",
          why: "AMD or Intel 64-bit AWS EC2 AMI images can boot with UEFI as well as legacy BIOS.",
          source: RN8("8.9") },
      ],
    },
    {
      version: "8.10", date: "2024-05-22",
      meta: [["Kernel", "4.18.0-553"], ["Errata", "RHBA-2024:3135"]],
      theme: "The final RHEL 8 minor release, with a path to RHEL 9.",
      features: [
        { title: "Final minor release of RHEL 8", area: "Management", status: "GA",
          why: "No further RHEL 8 minor releases will follow. Maintenance support covers critical fixes until May 2029, so plan a move to RHEL 9 or 10.",
          note: "Details are on Red Hat's life cycle page, not in the 8.10 release notes.",
          source: "https://access.redhat.com/support/policy/updates/errata" },
        { title: "Leapp upgrade from 8.10 to RHEL 9", area: "Upgrades", status: "GA",
          why: "Leapp upgrades an existing RHEL 8.10 system in place to a supported RHEL 9 minor release.",
          shell: `sudo dnf install leapp-upgrade
sudo leapp preupgrade
# Review /var/log/leapp/leapp-report.txt and fix inhibitors, then:
sudo leapp upgrade
sudo reboot`,
          note: "Check the supported in-place upgrade paths page for the allowed 9.x target. Back up first.",
          source: RN8("8.10") },
        { title: "IdM sign-in with external IdPs now fully supported", area: "Identity", status: "GA",
          why: "Delegating authentication to an IdP that supports the OAuth 2 device flow, with Kerberos single sign-on afterwards, graduates from preview.",
          source: RN8("8.10") },
        { title: "Podman 4.9 era updates", area: "Containers", status: "GA",
          why: "SQLite is fully supported as Podman's default database, Containerfiles accept multi-line HereDoc instructions, and containers.conf modules load preset configurations.",
          shell: `# Containerfile
FROM registry.access.redhat.com/ubi8/ubi-minimal
RUN <<EOF
microdnf install -y tzdata
microdnf clean all
EOF`,
          note: "podman farm build for multi-architecture images is a Technology Preview in 8.10. The CNI network stack and BoltDB backend are deprecated.",
          source: RN8("8.10") },
        { title: "Python 3.12, Ruby 3.3, PHP 8.2, nginx 1.24, MariaDB 10.11, PostgreSQL 16", area: "Developers", status: "GA",
          why: "The last minor release brings a broad set of newer runtimes and databases.",
          shell: `sudo dnf install python3.12
sudo dnf module install postgresql:16/server`,
          source: RN8("8.10") },
        { title: "Updated compliance profiles including PCI DSS 4.0", area: "Security", status: "GA",
          why: "SCAP Security Guide 0.1.72 updates the CIS profiles, adds a profile aligned with PCI DSS 4.0, and covers the latest DISA STIG policies.",
          shell: `oscap info /usr/share/xml/scap/ssg/content/ssg-rhel8-ds.xml`,
          note: "The command lists the profile IDs available on your system.",
          source: RN8("8.10") },
      ],
    },
  ],
};

const LEGACY = {
  rhl: [
  {
    "version": "0.9",
    "date": "1994-10-31",
    "codename": "Halloween",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "1.0",
    "date": "1995-05-01",
    "codename": "Mother's Day",
    "approx": true,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "1.1",
    "date": "1995-08-01",
    "codename": "Mother's Day+0.1",
    "approx": true,
    "type": "bug fix",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "2.0",
    "date": "1995-09-20",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "2.1",
    "date": "1995-11-23",
    "codename": "Bluesky",
    "approx": false,
    "type": "bug fix",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "3.0.3",
    "date": "1996-05-01",
    "codename": "Picasso",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "3.9",
    "date": "1996-07-01",
    "codename": "Rembrandt",
    "approx": true,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "4.0",
    "date": "1996-10-03",
    "codename": "Colgate",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "4.1",
    "date": "1997-02-03",
    "codename": "Vanderbilt",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "4.2",
    "date": "1997-05-19",
    "codename": "Biltmore",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "4.8",
    "date": "1997-08-27",
    "codename": "Thunderbird",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "4.9",
    "date": "1997-11-07",
    "codename": "Mustang",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "5.0",
    "date": "1997-12-01",
    "codename": "Hurricane",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "5.1",
    "date": "1998-05-22",
    "codename": "Manhattan",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "5.2",
    "date": "1998-11-02",
    "codename": "Apollo",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "5.9",
    "date": "1999-03-17",
    "codename": "Starbuck",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.0",
    "date": "1999-04-26",
    "codename": "Hedwig",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.0.50",
    "date": "1999-09-06",
    "codename": "Lorax",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.1",
    "date": "1999-10-04",
    "codename": "Cartman",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.1.92",
    "date": "2000-02-09",
    "codename": "Piglet",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.2",
    "date": "2000-04-03",
    "codename": "Zoot",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "6.9.5",
    "date": "2000-07-31",
    "codename": "Pinstripe",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.0",
    "date": "2000-09-25",
    "codename": "Guinness",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.0.90",
    "date": "2001-01-31",
    "codename": "Fisher",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.0.91",
    "date": "2001-02-21",
    "codename": "Wolverine",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.1",
    "date": "2001-04-16",
    "codename": "Seawolf",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.1.93",
    "date": "2001-08-02",
    "codename": "Roswell",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.2",
    "date": "2001-10-22",
    "codename": "Enigma",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.2A",
    "date": "2001-12-29",
    "codename": "EnigmaA",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.2.91",
    "date": "2002-03-22",
    "codename": "Skipjack",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.3",
    "date": "2002-05-06",
    "codename": "Valhalla",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "7.3.29",
    "date": "2002-07-04",
    "codename": "Limbo",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "8.0",
    "date": "2002-09-30",
    "codename": "Psyche",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "9.0",
    "date": "2003-03-31",
    "codename": "Shrike",
    "approx": false,
    "type": "stable",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  },
  {
    "version": "9.0.93",
    "date": "2003-07-21",
    "codename": "Severn",
    "approx": false,
    "type": "beta",
    "source": "https://en.wikipedia.org/wiki/Red_Hat_Linux"
  }
],
  rhel: [
  {
    "version": "2.1",
    "date": "2002-03-23",
    "kernel": "2.4.9-e.3",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.1",
    "label": "2.1 Update 1",
    "date": "2003-02-14",
    "kernel": "2.4.9-e.12",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.2",
    "label": "2.1 Update 2",
    "date": "2003-03-29",
    "kernel": "2.4.9-e.24",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.0",
    "date": "2003-10-22",
    "kernel": "2.4.21-4",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.1",
    "label": "3 Update 1",
    "date": "2004-01-16",
    "kernel": "2.4.21-9",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.4",
    "label": "2.1 Update 4",
    "date": "2004-04-21",
    "kernel": "2.4.9-e.40",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.2",
    "label": "3 Update 2",
    "date": "2004-05-12",
    "kernel": "2.4.21-15",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.5",
    "label": "2.1 Update 5",
    "date": "2004-08-18",
    "kernel": "2.4.9-e.49",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.3",
    "label": "3 Update 3",
    "date": "2004-09-03",
    "kernel": "2.4.21-20",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.4",
    "label": "3 Update 4",
    "date": "2004-12-12",
    "kernel": "2.4.21-27",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.6",
    "label": "2.1 Update 6",
    "date": "2004-12-13",
    "kernel": "2.4.9-e.57",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.0",
    "date": "2005-02-15",
    "kernel": "2.6.9-5",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "2.1.7",
    "label": "2.1 Update 7",
    "date": "2005-04-28",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.5",
    "label": "3 Update 5",
    "date": "2005-05-18",
    "kernel": "2.4.21-32",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.1",
    "label": "4 Update 1",
    "date": "2005-06-08",
    "kernel": "2.6.9-11",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.6",
    "label": "3 Update 6",
    "date": "2005-09-28",
    "kernel": "2.4.21-37",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.2",
    "label": "4 Update 2",
    "date": "2005-10-05",
    "kernel": "2.6.9-22",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.3",
    "label": "4 Update 3",
    "date": "2006-03-12",
    "kernel": "2.6.9-34",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.7",
    "label": "3 Update 7",
    "date": "2006-03-17",
    "kernel": "2.4.21-40",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.8",
    "label": "3 Update 8",
    "date": "2006-07-20",
    "kernel": "2.4.21-47",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.4",
    "label": "4 Update 4",
    "date": "2006-08-10",
    "kernel": "2.6.9-42",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.0",
    "date": "2007-03-15",
    "kernel": "2.6.18-8",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.5",
    "label": "4 Update 5",
    "date": "2007-05-01",
    "kernel": "2.6.9-55",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "3.9",
    "label": "3 Update 9",
    "date": "2007-06-20",
    "kernel": "2.4.21-50",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.1",
    "date": "2007-11-07",
    "kernel": "2.6.18-53",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.6",
    "label": "4 Update 6",
    "date": "2007-11-15",
    "kernel": "2.6.9-67",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.2",
    "date": "2008-05-21",
    "kernel": "2.6.18-92",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.7",
    "label": "4 Update 7",
    "date": "2008-07-29",
    "kernel": "2.6.9-78",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.3",
    "date": "2009-01-20",
    "kernel": "2.6.18-128",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.8",
    "label": "4 Update 8",
    "date": "2009-05-19",
    "kernel": "2.6.9-89",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.4",
    "date": "2009-09-02",
    "kernel": "2.6.18-164",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.5",
    "date": "2010-03-30",
    "kernel": "2.6.18-194",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.0",
    "date": "2010-11-09",
    "kernel": "2.6.32-71",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.6",
    "date": "2011-01-13",
    "kernel": "2.6.18-238",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "4.9",
    "label": "4 Update 9",
    "date": "2011-02-16",
    "kernel": "2.6.9-100",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.1",
    "date": "2011-05-19",
    "kernel": "2.6.32-131.0.15",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.7",
    "date": "2011-07-21",
    "kernel": "2.6.18-274",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.2",
    "date": "2011-12-06",
    "kernel": "2.6.32-220",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.8",
    "date": "2012-02-20",
    "kernel": "2.6.18-308",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.3",
    "date": "2012-06-20",
    "kernel": "2.6.32-279",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.9",
    "date": "2013-01-07",
    "kernel": "2.6.18-348",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.4",
    "date": "2013-02-21",
    "kernel": "2.6.32-358",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.10",
    "date": "2013-10-01",
    "kernel": "2.6.18-371",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.5",
    "date": "2013-11-21",
    "kernel": "2.6.32-431",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.0",
    "date": "2014-06-09",
    "kernel": "3.10.0-123",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "5.11",
    "date": "2014-09-16",
    "kernel": "2.6.18-398",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.6",
    "date": "2014-10-14",
    "kernel": "2.6.32-504",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.1",
    "date": "2015-03-05",
    "kernel": "3.10.0-229",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.7",
    "date": "2015-07-22",
    "kernel": "2.6.32-573",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.2",
    "date": "2015-11-19",
    "kernel": "3.10.0-327",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.8",
    "date": "2016-05-10",
    "kernel": "2.6.32-642",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.3",
    "date": "2016-11-03",
    "kernel": "3.10.0-514",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.9",
    "date": "2017-03-21",
    "kernel": "2.6.32-696",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.4",
    "date": "2017-07-31",
    "kernel": "3.10.0-693",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.5",
    "date": "2018-04-10",
    "kernel": "3.10.0-862",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "6.10",
    "date": "2018-06-19",
    "kernel": "2.6.32-754",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.6",
    "date": "2018-10-30",
    "kernel": "3.10.0-957",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.7",
    "date": "2019-08-06",
    "kernel": "3.10.0-1062",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.8",
    "date": "2020-03-31",
    "kernel": "3.10.0-1127",
    "source": "https://access.redhat.com/articles/3078"
  },
  {
    "version": "7.9",
    "date": "2020-09-29",
    "kernel": "3.10.0-1160",
    "source": "https://access.redhat.com/articles/3078"
  }
],
  codenames: {"2": "Pensacola", "3": "Taroon", "4": "Nahant", "5": "Tikanga", "6": "Santiago", "7": "Maipo", "8": "Ootpa", "9": "Plow", "10": "Coughlan"},
  codenameSource: "https://en.wikipedia.org/wiki/Red_Hat_Enterprise_Linux"
};

const MORE_RHEL9 = {
  "9.0": [
    { kind: "Security", area: "Networking", title: "Libreswan drops IKEv1 by default", text: "IPsec now accepts only the more secure IKEv2 unless you explicitly add ikev1-policy=accept to your configuration.", source: RN("9.0") },
    { kind: "Security", area: "Security", title: "SELinux blocks text-relocation libraries by default", text: "The selinuxuser_execmod boolean is now off, so SELinux users cannot run libraries needing text relocation unless they carry the textrel_shlib_t label.", source: RN("9.0") },
    { kind: "Security", area: "Security", title: "OpenSSH supports U2F/FIDO security keys", text: "Hardware security keys can now be used with SSH directly, without going through the PKCS #11 interface.", source: RN("9.0") },
    { kind: "Enhancement", area: "Kernel", title: "cgroup v2 is the default", text: "Resource control now uses the single-hierarchy cgroup v2 model with deep systemd integration out of the box.", source: RN("9.0") },
    { kind: "Enhancement", area: "Filesystems", title: "exFAT file system support", text: "You can now mount, format and use exFAT, the file system commonly found on flash drives and memory cards.", source: RN("9.0") },
    { kind: "Enhancement", area: "Networking", title: "firewalld intra-zone forwarding on by default", text: "Traffic can now be forwarded between interfaces or sources inside the same firewalld zone without extra configuration.", source: RN("9.0") },
    { kind: "Deprecated", area: "Networking", id: "network-teaming", title: "Network teams are deprecated", text: "The teamd service and libteam will go away in the next major release, so use bonds instead.", source: RN("9.0") },
    { kind: "Removed", area: "Networking", title: "Legacy network-scripts removed", text: "The ifup and ifdown network-scripts are gone; NetworkManager manages all network configuration.", replacement: "NetworkManager", source: CONS9 },
    { kind: "Removed", area: "Security", id: "selinux-disable-config", title: "SELinux can't be disabled in /etc/selinux/config", text: "SELINUX=disabled in the config file no longer turns SELinux off. Use the selinux=0 kernel parameter instead.", replacement: "selinux=0 kernel parameter", source: CONS9 },
    { kind: "Removed", area: "Web servers", id: "mod-php", title: "mod_php removed", text: "Apache runs PHP through PHP-FPM; the mod_php module is gone.", replacement: "PHP-FPM", source: CONS9 },
    { kind: "Removed", area: "Automation", title: "Ansible Engine 2.9 removed", text: "RHEL 9 ships ansible-core, a smaller base with collections installed separately, instead of Ansible Engine 2.9.", replacement: "ansible-core", source: CONS9 },
    { kind: "Removed", area: "Diagnostics", title: "ABRT removed", text: "The ABRT crash reporting tool is gone; systemd-coredump collects crash dumps.", replacement: "systemd-coredump", source: CONS9 },
    { kind: "Removed", area: "Kernel", title: "crashkernel=auto no longer supported", text: "Set an explicit crashkernel value for kdump instead of auto.", replacement: "explicit crashkernel values", source: CONS9 },
    { kind: "Removed", area: "Identity", title: "NIS server and nss-pam-ldapd removed", text: "ypserv, ypbind and the other NIS components are gone, as is nss-pam-ldapd. Use IdM and SSSD.", replacement: "IdM; SSSD", source: CONS9 },
    { kind: "Removed", area: "Virtualization", title: "SPICE and QXL removed", text: "Virtual machines use VNC for remote display instead of the SPICE protocol and QXL graphics.", replacement: "VNC", source: CONS9 },
    { kind: "Removed", area: "Virtualization", title: "KVM on IBM POWER removed", text: "RHEL 9 no longer supports running KVM virtual machines on IBM POWER hosts.", source: CONS9 },
    { kind: "Removed", area: "Security", title: "TPM 1.2 support removed", text: "Only TPM 2.0 is supported.", replacement: "TPM 2.0", source: CONS9 },
    { kind: "Removed", area: "Platform", title: "redhat-lsb and lsb_release removed", text: "Read release information from /etc/os-release instead.", replacement: "/etc/os-release", source: CONS9 },
    { kind: "Removed", area: "Storage", title: "Python-based VDO manager removed", text: "Create and manage VDO volumes through LVM (LVM-VDO).", replacement: "LVM-VDO", source: CONS9 },
    { kind: "Removed", area: "Storage", title: "NFSv2 removed", text: "The NFS client and server no longer support NFS version 2.", source: CONS9 },
    { kind: "Removed", area: "Boot", title: "32-bit UEFI boot removed", text: "Systems with 32-bit UEFI firmware can't boot RHEL 9.", source: CONS9 },
    { kind: "Removed", area: "Networking", title: "WEP Wi-Fi removed", text: "Wi-Fi connections must use WPA2 or WPA3.", replacement: "WPA2 or WPA3", source: CONS9 },
    { kind: "Removed", area: "Desktop", title: "Legacy X.Org drivers removed", text: "The ati, intel, nouveau, qxl and vesa X.Org drivers are gone; the generic modesetting driver is used.", replacement: "modesetting driver", source: CONS9 },
  ],
  "9.1": [
    { kind: "Security", area: "Security", title: "2048-bit minimum RSA key size for OpenSSH", text: "System-wide crypto policies now make OpenSSH reject RSA keys shorter than 2048 bits by default.", source: RN("9.1") },
    { kind: "Enhancement", area: "Networking", title: "Migrate ifcfg profiles to NetworkManager key files", text: "NetworkManager can convert existing ifcfg-rh connection profiles to the key file format so all profiles live in one place.", source: RN("9.1") },
    { kind: "Enhancement", area: "Installer", title: "GRUB boot menu hidden by default", text: "The boot menu is hidden on normal restarts from the desktop or login screen for a smoother boot.", source: RN("9.1") },
    { kind: "Enhancement", area: "Networking", title: "chrony uses NTP servers from DHCPv6", text: "The NetworkManager dispatcher script now picks up NTP servers offered over DHCPv6, in addition to DHCPv4.", source: RN("9.1") },
    { kind: "Security", area: "Virtualization", title: "RHEL 9 guests support AMD SEV-SNP", text: "Virtual machines running RHEL 9 can use SEV-SNP for stronger memory integrity protection against hypervisor-based attacks.", source: RN("9.1") },
    { kind: "Tech Preview", area: "Networking", title: "Multipath TCP via NetworkManager", text: "You can now control MPTCP with nmcli and make its settings persistent, as a Technology Preview.", source: RN("9.1") },
    { kind: "Deprecated", area: "Desktop", title: "GTK 2 is deprecated", text: "The legacy GTK 2 toolkit and its related packages are deprecated, so applications should move to newer GTK versions.", source: RN("9.1") }
  ],
  "9.2": [
    { kind: "Enhancement", area: "Package management", title: "dnf offline-upgrade command", text: "You can now apply updates offline with dnf offline-upgrade, which runs them during a reboot instead of on the live system.", source: RN("9.2") },
    { kind: "Enhancement", area: "Networking", title: "Multipath TCP fully supported in NetworkManager", text: "MPTCP configuration through nmcli, previously a Technology Preview, is now a fully supported feature.", source: RN("9.2") },
    { kind: "Enhancement", area: "Kernel", title: "Optional 64k page size kernel for ARM", text: "A new kernel-64k package offers 64k pages for better performance with large datasets on ARM.", source: RN("9.2") },
    { kind: "Enhancement", area: "System roles", title: "New ad_integration system role", text: "Ansible can now join a RHEL system directly to an Active Directory domain.", source: RN("9.2") },
    { kind: "Security", area: "Security", title: "fapolicyd can filter the RPM database", text: "A new rpm-filter.conf file lets you choose which RPM-installed files fapolicyd trusts, so you can block or allow specific applications.", source: RN("9.2") },
    { kind: "Enhancement", area: "Identity", title: "EST certificate enrollment protocol", text: "IdM and Certificate System now support Enrollment over Secure Transport (RFC 7030) for provisioning certificates from a CA.", source: RN("9.2") },
    { kind: "Deprecated", area: "Kernel", title: "kexec_load system call is deprecated", text: "kexec_file_load is now the default on all architectures and will replace kexec_load in future releases.", source: RN("9.2") }
  ],
  "9.3": [
    { kind: "Security", area: "Security", title: "OpenSSL guards against Bleichenbacher-style attacks", text: "RSA PKCS #1 v1.5 decryption now returns a random message instead of an error on bad padding, closing a known attack path.", source: RN("9.3") },
    { kind: "Security", area: "Compliance", title: "ANSSI-BP-028 profiles updated to v2.0", text: "The French ANSSI security profiles in the SCAP Security Guide now follow version 2.0 of the benchmark.", source: RN("9.3") },
    { kind: "Security", area: "Dynamic languages", title: "Perl HTTP::Tiny verifies TLS by default", text: "The verify_SSL option now defaults to on, fixing CVE-2023-31486 and CVE-2023-31484.", source: RN("9.3") },
    { kind: "Enhancement", area: "Package management", title: "DNF Automatic can reboot after updates", text: "A new reboot option lets dnf-automatic restart the system automatically after an upgrade.", source: RN("9.3") },
    { kind: "Enhancement", area: "Cloud", title: "nm-cloud-setup supports AWS IMDSv2", text: "EC2 instances using the stricter Instance Metadata Service v2 can now be configured with nm-cloud-setup.", source: RN("9.3") },
    { kind: "Enhancement", area: "Filesystems", title: "Courteous NFS server", text: "The kernel NFS server no longer revokes leases of clients that lost contact, as long as nobody else needs the files.", source: RN("9.3") },
    { kind: "Enhancement", area: "System roles", title: "New systemd system role", text: "You can deploy unit files and manage systemd units on many systems with one Ansible role.", source: RN("9.3") },
    { kind: "Removed", area: "Virtualization", title: "Intel vGPU Technology Preview removed", text: "Splitting an Intel GPU into mediated devices for several VMs is no longer available.", source: RN("9.3") }
  ],
  "9.4": [
    { kind: "Security", area: "Security", title: "Finer control of SSH MACs in crypto-policies", text: "The old ssh_etm option became a tri-state etm@SSH option, giving more precise control over MAC algorithms.", source: RN("9.4") },
    { kind: "Enhancement", area: "Storage", title: "NVMe/FC boot from SAN fully supported", text: "Booting from NVMe over Fibre Channel, a Technology Preview since 9.2, is now fully supported.", source: RN("9.4") },
    { kind: "Security", area: "Kernel", title: "Intel SGX fully supported", text: "The kernel provides SGX versions 1 and 2 for protecting code and data inside hardware enclaves.", source: RN("9.4") },
    { kind: "Enhancement", area: "Web console", title: "Web console generates Ansible and shell scripts", text: "The kdump page now offers copy-ready automation scripts so you can apply the same configuration on many systems.", source: RN("9.4") },
    { kind: "Enhancement", area: "System roles", title: "snapshot system role for LVM snapshots", text: "A new role creates, configures and manages LVM snapshots with Ansible.", source: RN("9.4") },
    { kind: "Enhancement", area: "Containers", title: "Toolbx is available", text: "Install development and debugging tools in a mutable container based on a UBI toolbox image without touching the base OS.", source: RN("9.4") },
    { kind: "Deprecated", area: "Kernel", id: "cgroups-v1", title: "cgroups v1 is deprecated", text: "RHEL 9 defaults to cgroups v2, and RHEL 10 will not boot systemd in cgroups v1 mode at all.", source: RN("9.4") }
  ],
  "9.5": [
    { kind: "Security", area: "Compliance", title: "fips-mode-setup detects Argon2 LUKS volumes", text: "It aborts when open LUKS volumes use Argon2, which is not FIPS-compatible, so you do not lock yourself out.", source: RN("9.5") },
    { kind: "Enhancement", area: "Filesystems", title: "Quotas on tmpfs", text: "Administrators can now limit the space or memory users consume on a tmpfs file system to prevent memory exhaustion.", source: RN("9.5") },
    { kind: "Security", area: "Storage", title: "NVMe in-band authentication fully supported", text: "DH-HMAC-CHAP authentication for NVMe over Fabrics (NVMe/TCP), a Technology Preview since 9.2, is now fully supported.", source: RN("9.5") },
    { kind: "Enhancement", area: "Networking", title: "firewalld and nftables can run together", text: "The two systemd services no longer conflict, so you can enable both at once.", source: RN("9.5") },
    { kind: "Enhancement", area: "Security", title: "Faster CA lookups with directory-hash format", text: "Trusted CA roots are now also provided in the OpenSSL directory format, which speeds up certificate lookups and validation.", source: RN("9.5") },
    { kind: "Version update", area: "Compilers", title: "OpenJDK 17 becomes the default Java", text: "The default Java in RHEL 9 changes from the end-of-life OpenJDK 11 to OpenJDK 17.", source: RN("9.5") },
    { kind: "Enhancement", area: "Kernel", title: "noswap option for tmpfs mounts", text: "You can now stop tmpfs pages from being swapped out, which matters for POSIX shared memory on /dev/shm.", source: RN("9.5") },
    { kind: "Deprecated", area: "Containers", id: "runc", title: "runc container runtime is deprecated", text: "The default runtime is crun, and runc will be removed in a future major release.", source: RN("9.5") }
  ],
  "9.6": [
    { kind: "Security", area: "Security", title: "CBC ciphers can be blocked via crypto-policies", text: "CBC cipher suites are now disabled in OpenSSL when no CBC ciphers are enabled in the active policy.", source: RN("9.6") },
    { kind: "Security", area: "Kernel", title: "Landlock security module", text: "Processes such as Podman can set strict rules for their own file system access, limiting damage from a compromise.", source: RN("9.6") },
    { kind: "Security", area: "Security", title: "GRUB2 hardened against several CVEs", text: "Proactive fuzzing led to fixes for multiple GRUB2 flaws, some serious enough to receive CVEs.", source: RN("9.6") },
    { kind: "Enhancement", area: "Filesystems", title: "NFS with TLS fully supported", text: "RPC traffic between NFS clients and servers can now be encrypted with TLS in a supported way.", source: RN("9.6") },
    { kind: "Enhancement", area: "Storage", title: "Snapshot Manager (snapm) added", text: "A new tool manages system state snapshots across volumes, helping you roll back updates and boot earlier snapshots.", source: RN("9.6") },
    { kind: "Security", area: "Compilers", title: "ld warns about executable stacks", text: "The linker reports applications that use read-write-execute memory regions, a common target for buffer-overflow attacks.", source: RN("9.6") },
    { kind: "Security", area: "Identity", title: "HSM fully supported in IdM", text: "You can store IdM CA and KRA key pairs and certificates on a Hardware Security Module for physical key protection.", source: RN("9.6") },
    { kind: "Deprecated", area: "Security", title: "Keylime policy scripts replaced by keylime-policy", text: "The old policy management scripts are deprecated in favor of the new keylime-policy tool.", source: RN("9.6") }
  ],
  "9.7": [
    { kind: "Security", area: "Kernel", title: "Protected regular files and FIFOs sysctls on", text: "fs.protected_regular and fs.protected_fifos are enabled by default, making some data spoofing attacks harder.", source: RN("9.7") },
    { kind: "Security", area: "Security", title: "DNF verifies RPMv6 signatures", text: "A new multisig DNF plugin checks quantum-safe RPMv6 signatures alongside the usual RPMv4 ones.", source: RN("9.7") },
    { kind: "Enhancement", area: "Storage", title: "Automatic RAID checks on by default", text: "The raid-check service now runs at scheduled intervals after boot, giving periodic consistency checks without manual setup.", source: RN("9.7") },
    { kind: "Security", area: "Kernel", title: "Secure Boot on ARM64 via Microsoft-signed shim", text: "RHEL 9 on 64-bit ARM can use Secure Boot by default on platforms trusting the Microsoft UEFI CA.", source: RN("9.7") },
    { kind: "Enhancement", area: "Identity", title: "ipa-healthcheck warns of expiring certificates", text: "HTTP, Directory Server and PKINIT certificates now trigger warnings 28 days before expiry to avoid surprise downtime.", source: RN("9.7") },
    { kind: "Enhancement", area: "Kernel", title: "Jitter entropy disabled by default in rng-tools", text: "Modern CPUs and VMs already have a hardware entropy source, so this saves CPU cycles.", source: RN("9.7") },
    { kind: "Tech Preview", area: "Filesystems", title: "xfs_scrub for online XFS metadata checks", text: "Check all metadata on a mounted XFS file system, similar to xfs_repair -n on an unmounted one.", source: RN("9.7") },
    { kind: "Enhancement", area: "Containers", title: "--link for ADD and COPY in Containerfiles", text: "Buildah and Podman can add new content as its own image layer.", source: RN("9.7") }
  ],
  "9.8": [
    { kind: "Security", area: "Security", title: "sshd CanonicalMatchUser directive", text: "Match User blocks can look up the real username first, so capitalized Active Directory names cannot bypass chroot restrictions.", source: RN("9.8") },
    { kind: "Version update", area: "Dynamic languages", title: "Python 3.14 stack available", text: "A new alternative python3.14 stack is now included for developing and running applications.", source: RN("9.8") },
    { kind: "Security", area: "Kernel", title: "kpatch shows which CVEs live patches fix", text: "Administrators can verify that specific CVEs are remediated even when the installed kernel version looks vulnerable.", source: RN("9.8") },
    { kind: "Version update", area: "Networking", title: "FRRouting 10 as a separate package", text: "The new frr10 package sits beside frr 8, so you can adopt newer routing features without replacing the old one.", source: RN("9.8") },
    { kind: "Enhancement", area: "System roles", title: "Storage role manages disk partitions", text: "You can add, remove, resize and format partitions with the storage role in a repeatable way.", source: RN("9.8") },
    { kind: "Enhancement", area: "Identity", title: "AD trust with Windows Server 2025", text: "IdM can set up a cross-forest trust with Active Directory forests whose domain controllers run Windows Server 2025.", source: RN("9.8") },
    { kind: "Enhancement", area: "Storage", title: "Multipath removes unmapped LUNs", text: "The new purge_disconnected option removes devices of disconnected LUNs, preventing queued I/O or writes to a repurposed LUN.", source: RN("9.8") },
    { kind: "Version update", area: "Compilers", title: "LLVM toolset rebased to version 21", text: "The llvm toolset moves to version 21 and dependent RHEL 9 packages were rebuilt against it.", source: RN("9.8") }
  ],
  "9.9": [
    { kind: "Security", area: "Networking", title: "TCP-AO support in sockets", text: "TCP Authentication Option (RFC 5925) replaces TCP-MD5, which is weak against collision attacks.", source: RN("9.9") },
    { kind: "Enhancement", area: "Identity", title: "LMDB backend in Directory Server fully supported", text: "The LMDB backend, previously a Technology Preview, can now be used in production with full support.", source: RN("9.9") },
    { kind: "Enhancement", area: "Identity", title: "authselect turns off group merging by default", text: "Group lookups no longer contact every identity provider unless you enable merging, which improves performance.", source: RN("9.9") },
    { kind: "Enhancement", area: "System roles", title: "New auditd system role", text: "Ansible can manage auditd.conf and deploy persistent audit rules, standardizing audit logging across systems.", source: RN("9.9") },
    { kind: "Enhancement", area: "Kernel", title: "KSM can merge only zero pages", text: "A new redhat_only_zero_pages parameter lets Kernel Samepage Merging deduplicate zero-filled pages while skipping all others.", source: RN("9.9") },
    { kind: "Enhancement", area: "High availability", title: "pcs commands for renaming cluster nodes", text: "New pcs cluster node rename commands replace many manual configuration edits.", source: RN("9.9") },
    { kind: "Enhancement", area: "Networking", title: "nmcli can set interfaces managed or unmanaged", text: "The nmcli device set managed --permanent command persistently controls whether NetworkManager manages an interface.", source: RN("9.9") },
    { kind: "Deprecated", area: "Lightspeed", title: "command-line-assistant package deprecated", text: "Use goose-redhat as the client for the Red Hat command line assistant backend; the old package stays available but gets no new features.", source: RN("9.9") }
  ]
};

const MORE_OCPV = {
  "4.13": [
    { kind: "Enhancement", area: "Windows guests", title: "SVVP certification for Windows Server", text: "OpenShift Virtualization is certified in Microsoft's SVVP to run Windows Server workloads on RHCOS workers with Intel and AMD CPUs.", source: VN413 },
    { kind: "Security", area: "Security", title: "FIPS ready, but RHEL 9.2 not yet validated", text: "OpenShift Virtualization is FIPS ready, but the RHEL 9.2 base it now uses has not yet been submitted for FIPS validation.", source: VN413 },
    { kind: "Enhancement", area: "Web console", title: "New VM Configuration and Diagnostics tabs", text: "VM settings are grouped under a new Configuration tab, and a Diagnostics tab shows VM status conditions and volume snapshot status.", source: VN413 },
    { kind: "Enhancement", area: "Web console", title: "Paste clipboard text into the VNC console", text: "You can paste a string from your own clipboard straight into the guest when using the VNC console.", source: VN413 },
    { kind: "Removed", area: "Storage", title: "Alpha storage APIs retired", text: "Storage resources now migrate automatically to the beta API versions, and the old alpha versions are no longer supported.", source: VN413 },
    { kind: "Removed", area: "Virtual machines", title: "RHEL 6 guests no longer supported", text: "Red Hat Enterprise Linux 6 is no longer supported as a guest operating system on OpenShift Virtualization.", source: VN413 },
    { kind: "Tech Preview", area: "Networking", title: "DPDK readiness checkup", text: "A new checkup tests whether a cluster node can run a VM with a DPDK workload at zero packet loss.", source: VN413 },
    { kind: "Bug fix", area: "Backup", title: "VM snapshot restore no longer hangs", text: "Restoring a VM snapshot no longer hangs forever because of leftover PVC annotations created by the Containerized Data Importer.", source: VN413 }
  ],
  "4.14": [
    { kind: "Enhancement", area: "Cloud", title: "AWS bare metal GA, ROSA Classic supported", text: "Running OpenShift Virtualization on AWS bare-metal clusters is now generally available, and Red Hat OpenShift Service on AWS (ROSA) Classic is supported.", source: VN("4.14") },
    { kind: "Enhancement", area: "Storage", title: "Better defaults for more storage vendors", text: "Storage profiles now fill in the best access mode and volume mode automatically for CSI provisioners from Dell, HPE, IBM, Hitachi and others.", source: VN("4.14") },
    { kind: "Enhancement", area: "Storage", title: "Volume snapshots as boot sources", text: "You can now use volume snapshots as boot sources, and garbage collection of data volumes is off by default.", source: VN("4.14") },
    { kind: "Enhancement", area: "Scheduling", title: "Custom scheduler for VMs", text: "You can use a custom scheduler to place a virtual machine on a node.", source: VN("4.14") },
    { kind: "Enhancement", area: "Web console", title: "Temporary token for VNC access", text: "You can generate a temporary token to reach a VM's VNC console instead of sharing long-lived credentials.", source: VN("4.14") },
    { kind: "Deprecated", area: "Monitoring", title: "Many metrics changed or will change", text: "Several OpenShift Virtualization metrics changed, which can break custom dashboards, so review the published metric changes before upgrading.", source: VN("4.14") },
    { kind: "Bug fix", area: "Security", title: "Windows 11 VMs boot in FIPS mode", text: "Windows 11 virtual machines now boot on clusters running in FIPS mode, fixing a known issue from 4.13.", source: VN("4.14") }
  ],
  "4.15": [
    { kind: "Enhancement", area: "Virtual machines", title: "Guest serial console logs", text: "You can enable access to VM guest serial console logs to help troubleshooting; it is off by default and admins can change that.", source: VN("4.15") },
    { kind: "Enhancement", area: "Virtual machines", title: "Free page reporting on by default", text: "Free page reporting is now enabled by default, letting guests hand unused memory back to the host.", source: VN("4.15") },
    { kind: "Enhancement", area: "Storage", title: "Reason shown when clone falls back", text: "When a fast CSI clone cannot be used and slower host-assisted cloning runs instead, an annotation on the clone explains why.", source: VN("4.15") },
    { kind: "Enhancement", area: "Storage", title: "Disk sharing between VMs", text: "You can share block-mode disks, including LUN-backed disks, between multiple VMs; LUN sharing needs the SCSI persistentReservation feature gate.", source: VN("4.15") },
    { kind: "Enhancement", area: "Networking", title: "DPDK on SR-IOV is generally available", text: "Configuring a cluster for DPDK workloads on SR-IOV was a Technology Preview and is now generally available.", source: VN("4.15") },
    { kind: "Enhancement", area: "Web console", title: "Run latency and storage checkups in the console", text: "Network latency and storage validation checkups can now be started from the web console under Virtualization, Checkups.", source: VN("4.15") },
    { kind: "Tech Preview", area: "Virtual machines", title: "Nested virtualization on hosts", text: "You can enable nested virtualization on OpenShift Virtualization hosts as a Technology Preview.", source: VN("4.15") },
    { kind: "Bug fix", area: "Storage", title: "Cloning about 1000 VMs at once works", text: "Cloning a large number of VMs at the same time from the provided golden images now gets all of them running.", source: VN("4.15") }
  ],
  "4.16": [
    { kind: "Enhancement", area: "Web console", title: "Sysprep options when creating Windows VMs", text: "You can pick sysprep options while creating a Windows VM from an instance type, rather than customizing the VM afterwards.", source: VN("4.16") },
    { kind: "Enhancement", area: "Virtual machines", title: "Tekton tasks move to the Pipelines catalog", text: "The KubeVirt Tekton tasks now ship as part of the OpenShift Pipelines catalog.", source: VN("4.16") },
    { kind: "Enhancement", area: "Monitoring", title: "Alert runbooks now in one Git repository", text: "Runbooks for OpenShift Virtualization alerts are now maintained only in the openshift/runbooks Git repository.", source: VN("4.16") },
    { kind: "Enhancement", area: "Virtual machines", title: "Memory hot plug needs at least 1 GiB", text: "A VM must have at least 1 GiB of memory for memory hot plug to be enabled.", source: VN("4.16") },
    { kind: "Tech Preview", area: "Scheduling", title: "wasp-agent for higher VM density", text: "Admins can use the wasp-agent tool to overcommit RAM and assign swap to VM workloads for higher density.", source: VN("4.16") },
    { kind: "Tech Preview", area: "Storage", title: "Compatible with ODF Regional DR", text: "OpenShift Virtualization now supports compatibility with OpenShift Data Foundation Regional Disaster Recovery.", source: VN("4.16") },
    { kind: "Deprecated", area: "Monitoring", title: "Two resource-exceeded alerts deprecated", text: "The KubeVirtComponentExceedsRequestedMemory and KubeVirtComponentExceedsRequestedCPU alerts are deprecated and can safely be silenced.", source: VN("4.16") }
  ],
  "4.17": [
    { kind: "Enhancement", area: "Scheduling", title: "Memory overcommit with wasp-agent", text: "The wasp-agent assigns swap to worker nodes and manages pod evictions, so you can pack more VMs onto nodes by overcommitting RAM.", source: VN("4.17") },
    { kind: "Enhancement", area: "Virtual machines", title: "inferFromVolume works with container disks", text: "Imported container disks can now pass their default instance type and preference labels on to VMs created from them.", source: VN("4.17") },
    { kind: "Enhancement", area: "Storage", title: "Custom namespace for golden images", text: "Admins can pick a custom namespace for Red Hat golden images, which lets them restrict user access to the default one.", source: VN("4.17") },
    { kind: "Enhancement", area: "Virtual machines", title: "Instance type objects auto-upgrade API version", text: "Instance type objects stored in ControllerRevisions are updated to the latest API version automatically, so no manual migration is needed.", source: VN("4.17") },
    { kind: "Enhancement", area: "Storage", title: "Snapshot and export APIs now v1beta1", text: "The VirtualMachineSnapshot and VirtualMachineExport APIs both moved up to v1beta1.", source: VN("4.17") },
    { kind: "Enhancement", area: "Web console", title: "New focused virtualization view", text: "The web console has a condensed, virtualization-specific navigation view under Administrator, Virtualization, plus a guided tour.", source: VN("4.17") },
    { kind: "Deprecated", area: "Scheduling", title: "DevPreviewLongLifecycle descheduler profile", text: "The DevPreviewLongLifecycle profile is deprecated; the profile is now called LongLifecycle and is generally available.", source: VN("4.17") },
    { kind: "Removed", area: "Virtual machines", title: "tekton-tasks-operator removed", text: "The tekton-tasks-operator is gone; the Tekton tasks and example pipelines now come from the task catalog on ArtifactHub.", source: VN("4.17") }
  ],
  "4.18": [
    { kind: "Enhancement", area: "Storage", title: "Any storage class for vTPM and EFI state", text: "With ReadWriteOnce Filesystem support, any storage class can now hold the disks that persist VM state such as vTPM or EFI.", source: VN("4.18") },
    { kind: "Enhancement", area: "Web console", title: "Grow a VM disk PVC from the console", text: "You can increase a VM disk's PVC size while the VM runs, without leaving the VirtualMachines page.", source: VN("4.18") },
    { kind: "Enhancement", area: "Web console", title: "Control multiple VMs at once", text: "You can control the state of several virtual machines at once from the web console.", source: VN("4.18") },
    { kind: "Enhancement", area: "Networking", title: "Node network state topology diagram", text: "Cluster admins can view the node network state as a topology diagram showing network cards, bridges and bonds.", source: VN("4.18") },
    { kind: "Enhancement", area: "Monitoring", title: "More VM resource metrics", text: "New metrics show allocated storage, CPU and network resources per VM, which helps with capacity planning.", source: VN("4.18") },
    { kind: "Enhancement", area: "Storage", title: "Default storage class change re-imports boot sources", text: "Changing the default storage class deletes and re-imports existing boot sources, which matters for snapshot-based boot sources.", source: VN("4.18") },
    { kind: "Removed", area: "Virtual machines", title: "tekton-tasks-operator removed", text: "The tekton-tasks-operator is removed; Tekton tasks and example pipelines now live in the ArtifactHub task catalog.", source: VN("4.18") }
  ],
  "4.19": [
    { kind: "Security", area: "Live migration", title: "Migration now needs explicit permission", text: "Users must be granted the kubevirt.io:migrate cluster role to create, delete or update live migrations, which tightens default permissions.", source: VN("4.19") },
    { kind: "Enhancement", area: "Virtual machines", title: "Expand instance types into VM specs", text: "You can choose to expand VMs that use instance types and preferences, using InstancetypeReferencePolicy.", source: VN("4.19") },
    { kind: "Enhancement", area: "Storage", title: "PVC as source for custom boot-source imports", text: "A PVC can now be the source of a custom DataImportCron in the HyperConverged resource.", source: VN("4.19") },
    { kind: "Enhancement", area: "Web console", title: "VM tree view, search and bulk actions", text: "The VirtualMachines page gets a tree view, saved searches, usage summaries, confirmation dialogs and bulk actions such as labeling.", source: VN("4.19") },
    { kind: "Enhancement", area: "Monitoring", title: "New alerts and VM metrics", text: "New alert runbooks and metrics cover VM lifecycle, migrations, vNICs and allocated storage for running and stopped VMs.", source: VN("4.19") },
    { kind: "Enhancement", area: "Networking", title: "Create NNCPs from the topology view", text: "You can create a node network configuration policy in the cluster topology view and see it drawn live.", source: VN("4.19") },
    { kind: "Deprecated", area: "Virtual machines", title: "Some feature gates moved in HyperConverged", text: "DeployVmConsoleProxy, EnableApplicationAwareQuota and EnableCommonBootImageImport moved from spec.featureGates to spec; the old location is ignored.", source: VN("4.19") }
  ],
  "4.20": [
    { kind: "Enhancement", area: "Installation", title: "Update straight to a later z-stream", text: "You can update OpenShift Virtualization directly to a later z-stream release without applying each intermediate one.", source: VN("4.20") },
    { kind: "Enhancement", area: "Networking", title: "BGP routing for primary UDN VMs", text: "You can use BGP for dynamic ingress and egress routing of VMs attached to primary user-defined networks.", source: VN("4.20") },
    { kind: "Enhancement", area: "Virtual machines", title: "Guest agent ping probe is GA", text: "The guest agent ping probe, which checks that the QEMU guest agent is running, is now generally available.", source: VN("4.20") },
    { kind: "Enhancement", area: "Web console", title: "Migration progress bars", text: "The Migrations tab now shows a progress bar for each VM that is being live migrated.", source: VN("4.20") },
    { kind: "Enhancement", area: "Storage", title: "virtio-blk bus for hot plugged disks", text: "Hot plugged disks can now use virtio-blk, now the default, as well as virtio-scsi.", source: VN("4.20") },
    { kind: "Enhancement", area: "Cloud", title: "Azure Boost on ARO", text: "Using Microsoft Azure Boost with OpenShift Virtualization on Azure Red Hat OpenShift is now generally available.", source: VN("4.20") },
    { kind: "Deprecated", area: "Virtual machines", title: "Old virtctl ssh target syntax", text: "The virtctl ssh type/name[.namespace] syntax is deprecated; use type/name[/namespace] because older scripts might fail after upgrading.", source: VN("4.20") },
    { kind: "Removed", area: "Networking", title: "DPDK checkup removed", text: "The predefined checkup that tested whether a node could run a DPDK workload in a VM has been removed.", source: VN("4.20") }
  ],
  "4.21": [
    { kind: "Enhancement", area: "Installation", title: "MTC Operator can be removed on upgrade", text: "Admins can remove the end-of-life Migration Toolkit for Containers Operator during upgrade, since live storage migration no longer needs it.", source: VN("4.21") },
    { kind: "Enhancement", area: "Networking", title: "OVS bonding in node network wizard", text: "You can define Open vSwitch SLB bonding interfaces in the Node network configuration wizard to give VMs shared bonded uplinks.", source: VN("4.21") },
    { kind: "Enhancement", area: "Networking", title: "Localnet ClusterUserDefinedNetwork in the console", text: "You can create and manage ClusterUserDefinedNetwork resources with a localnet topology in the web console.", source: VN("4.21") },
    { kind: "Enhancement", area: "Scheduling", title: "View and change memory overcommit in console", text: "You can view and change the cluster's memory overcommitment from the Virtualization page of the web console.", source: VN("4.21") },
    { kind: "Enhancement", area: "Web console", title: "Third-party dynamic plugins", text: "Admins can add third-party tabs and actions, including bulk operations, to the virtualization console pages through dynamic plugins.", source: VN("4.21") },
    { kind: "Enhancement", area: "Monitoring", title: "VM labels as Prometheus labels", text: "A new kubevirt_vm_labels metric exposes VM labels, and a config map lets you allow or ignore specific labels.", source: VN("4.21") },
    { kind: "Deprecated", area: "Storage", title: "HotplugVolume gate replaced", text: "The HotplugVolume feature gate is deprecated and will be replaced by DeclarativeHotplugVolumes, which does not support ephemeral volumes.", source: VN("4.21") },
    { kind: "Removed", area: "Virtual machines", title: "Old virtctl ssh syntax and RPM removed", text: "The legacy virtctl ssh target syntax and the RHEL 8 kubevirt-virtctl RPM are removed; use explicit types like vm/name.", source: VN("4.21") }
  ],
  "4.22": [
    { kind: "Enhancement", area: "Monitoring", title: "Memory overcommit dashboard", text: "A dashboard shows whether node memory overcommit is leaving clusters underused or at risk, helping you decide when to expand.", source: VN("4.22") },
    { kind: "Enhancement", area: "Windows guests", title: "PSRP, WinRM or SSH for Windows automation", text: "You can pick PSRP, WinRM or SSH as the Ansible connection method for managing Windows hosts running on OpenShift Virtualization.", source: VN("4.22") },
    { kind: "Enhancement", area: "Storage", title: "Predictable PVC and DV names on clone", text: "A volumeNamePolicy lets you include the target VM name in cloned PVC and data volume names, which helps orchestrators that track names.", source: VN("4.22") },
    { kind: "Enhancement", area: "Storage", title: "New default PVC naming on restore and clone", text: "The volumeRestorePolicy default is now PrefixTargetName, so restore and clone requests prefix new PVC names with the target VM name.", source: VN("4.22") },
    { kind: "Enhancement", area: "Scheduling", title: "AAQ configurable in the console", text: "Admins can set up Application-Aware Quota in the web console to track VMs only, pods and VMs together, or each separately.", source: VN("4.22") },
    { kind: "Enhancement", area: "Web console", title: "Export VM inventory as CSV", text: "You can export VM details such as hostname, IP, node, memory and OS version in CSV format for inventory management.", source: VN("4.22") },
    { kind: "Security", area: "Storage", title: "Custom CA for VM image URLs", text: "Admins can add an internal certificate authority or self-signed certificate for HTTPS image sources in the Add Volume dialog.", source: VN("4.22") },
    { kind: "Bug fix", area: "Live migration", title: "Service account volumes survive migration", text: "Migrating a VM no longer invalidates its attached service account volumes, so workloads using those tokens keep working.", source: VN("4.22") }
  ],
  "5.0": [
    { kind: "Enhancement", area: "Installation", title: "Control Plane Only updates use ELC releases", text: "OpenShift 5 replaces EUS with Extended Life Cycle releases every third minor version, so Control Plane Only updates pass through two intermediate versions.", source: VN("5.0") },
    { kind: "Enhancement", area: "Installation", title: "Self-service Technical Supportability Review", text: "An AI-assisted review on the Red Hat Customer Portal checks your must-gather data and lists your cluster's top risks and fixes.", source: VN("5.0") },
    { kind: "Enhancement", area: "Virtual machines", title: "Pause the guest agent probe", text: "Adding an annotation pauses the guest agent probe, so the kubelet does not restart a VM while its guest OS is updating.", source: VN("5.0") },
    { kind: "Enhancement", area: "Networking", title: "Default network per project", text: "Cluster admins can set a default network for a project, either the pod network or a NAD, which new VMs there use automatically.", source: VN("5.0") },
    { kind: "Enhancement", area: "Storage", title: "Scratch space follows the target storage class", text: "CDI now provisions scratch space from the target volume's storage class instead of the cluster default, unless you override it.", source: VN("5.0") },
    { kind: "Enhancement", area: "Monitoring", title: "Perses-based virtualization dashboards", text: "Perses dashboards for VM inventory, resource use and top consumers are deployed automatically and viewed under Observe, Dashboards (Perses).", source: VN("5.0") },
    { kind: "Tech Preview", area: "Security", title: "Opt out of role aggregation", text: "Setting roleAggregationStrategy to Manual stops the virtualization admin, edit and view roles from being aggregated to regular users.", source: VN("5.0") },
    { kind: "Bug fix", area: "Storage", title: "Detached disks survive deleting the old VM", text: "Detached disks no longer keep a stale owner reference, so deleting the original VM no longer removes a disk now used elsewhere.", source: VN("5.0") }
  ]
};

const MORE_RHEL10 = {
  "10.0": [
    { kind: "Enhancement", area: "Networking", title: "Kea DHCP server replaces ISC DHCP", text: "RHEL 10 ships Kea, a modern DHCPv4, DHCPv6 and dynamic DNS server with module hooks, in place of the older ISC DHCP server.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Storage", title: "Snapshot Manager (snapm) added", text: "The new snapm tool takes snapshots of the whole system state and boots or rolls back to them, which makes risky updates easier to undo.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Removed", area: "Networking", id: "network-teaming", title: "Network teaming removed; use bonding", text: "The teamd service and libteam library are gone, so any team configuration must be moved to a bond before upgrading from RHEL 9.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/removed-features" },
    { kind: "Removed", area: "Compliance", title: "scap-workbench and oscap-anaconda-addon removed", text: "Use the oscap and oscap-ssh commands for compliance scans, and build compliant images instead of using the installer add-on.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/removed-features" },
    { kind: "Enhancement", area: "Software management", title: "DNF skips filelists metadata by default", text: "DNF no longer downloads the large filelists repository metadata unless it is needed, so commands respond faster and use less disk space.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Networking", title: "firewalld can block unlisted forwarded ports", text: "The new StrictForwardPorts option in firewalld 2.3.0 only allows destination-NAT traffic for explicitly enabled forward ports, which also blocks container-published ports.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Networking", title: "dnsconfd simplifies local DNS caching", text: "The new dnsconfd daemon sets up DNS caching, split DNS and DNS over TLS without hand-written resolver configuration.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Security", area: "Security", title: "Keylime agent supports device identity", text: "Keylime agent 0.2.5 adds IDevID and IAK device identity support and enables TLS 1.3 for agent connections.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Version update", area: "Kernel", title: "Kernel 6.12 base", text: "RHEL 10.0 is built on Linux kernel 6.12.0, and the pstore EFI backend can now be switched at runtime without a reboot.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/new-features-and-enhancements" },
    { kind: "Removed", area: "Installer", title: "initial-setup and several Kickstart options removed", text: "Use gnome-initial-setup instead of initial-setup, and replace removed Kickstart options such as pwpolicy, the auth command and timezone --ntpservers with their newer equivalents.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.0_release_notes/removed-features" },
    { kind: "Removed", area: "Desktop", title: "X.Org server and TigerVNC removed", text: "GNOME runs on Wayland only, with Xwayland for X11 apps, and the TigerVNC server is gone. Remote desktop access uses RDP.", replacement: "Wayland; GNOME Remote Desktop (RDP)", source: CONS10 },
    { kind: "Removed", area: "Infrastructure", title: "Redis removed", text: "The redis packages are replaced by Valkey, a fork of Redis that keeps its protocol and commands.", replacement: "valkey", source: CONS10 },
    { kind: "Removed", area: "Infrastructure", title: "ISC DHCP removed", text: "The dhcpd server, relay and the dhclient client are gone. Kea serves DHCP, and NetworkManager's internal client handles DHCP on hosts.", replacement: "Kea; NetworkManager internal DHCP client", source: CONS10 },
    { kind: "Removed", area: "Infrastructure", title: "sendmail removed", text: "The sendmail packages are no longer shipped; Postfix is the mail transfer agent.", replacement: "postfix", source: CONS10 },
    { kind: "Removed", area: "Networking", title: "ifcfg network files no longer supported", text: "NetworkManager no longer reads /etc/sysconfig/network-scripts/ifcfg-* files. Move the settings to NetworkManager keyfiles, for example with nmcli connection migrate.", replacement: "NetworkManager keyfiles", source: CONS10 },
    { kind: "Removed", area: "Kernel", id: "cgroups-v1", title: "cgroups v1 boot mode removed", text: "systemd can no longer boot the system in cgroups v1 mode, so workloads and tools must work with cgroups v2.", replacement: "cgroups v2", source: CONS10 },
    { kind: "Removed", area: "Containers", id: "runc", title: "runc and CNI networking removed", text: "Podman uses the crun runtime and Netavark for container networking; the runc runtime and the CNI plugins are gone.", replacement: "crun; netavark", source: CONS10 },
    { kind: "Removed", area: "Storage", title: "GFS2 and the Resilient Storage Add-On removed", text: "The GFS2 cluster file system and the Resilient Storage Add-On are not available in RHEL 10.", source: CONS10 },
    { kind: "Removed", area: "Storage", title: "XFS V4 on-disk format no longer supported", text: "File systems still in the old V4 format must be backed up, recreated as V5 and restored before they can be mounted.", replacement: "XFS V5", source: CONS10 },
    { kind: "Removed", area: "Storage", title: "kvdo module removed; VDO moves to dm-vdo", text: "VDO volumes are handled by the upstream dm-vdo target, and the old VDO sysfs parameters are gone.", replacement: "dm-vdo", source: CONS10 },
    { kind: "Removed", area: "Security", title: "fips-mode-setup removed", text: "FIPS mode can no longer be switched on after installation. Install with the fips=1 boot option instead.", replacement: "fips=1 at install time", source: CONS10 },
    { kind: "Removed", area: "Security", title: "SHA1 crypto subpolicy removed", text: "The SHA1 subpolicy that re-enabled SHA-1 signatures on RHEL 9 is gone.", source: CONS10 },
    { kind: "Removed", area: "Identity", title: "NIS and nscd removed", text: "NIS client support (libnsl2), the NIS server emulator and the nscd caching daemon are gone. Use IdM and SSSD for identity and caching.", replacement: "IdM; SSSD", source: CONS10 },
    { kind: "Removed", area: "Web servers", title: "mod_auth_mellon removed", text: "SAML authentication through mod_auth_mellon is gone; move to OpenID Connect with mod_auth_openidc.", replacement: "mod_auth_openidc", source: CONS10 },
    { kind: "Removed", area: "Desktop", title: "gedit, gnome-terminal, eog and evince replaced", text: "The default GNOME apps change to GNOME Text Editor, Ptyxis, Loupe and Papers.", replacement: "gnome-text-editor; ptyxis; loupe; papers", source: CONS10 },
    { kind: "Removed", area: "Desktop", title: "LibreOffice no longer included", text: "The libreoffice packages are not part of RHEL 10.", source: CONS10 },
    { kind: "Removed", area: "Developers", title: "OpenJDK 8, 11 and 17 not included", text: "The java-1.8.0, java-11 and java-17 OpenJDK packages are not part of RHEL 10.", source: CONS10 },
    { kind: "Removed", area: "Virtualization", title: "Old VM machine types and CPU models removed", text: "The i440fx-rhel7.6 machine type and pre-Nehalem Intel and pre-Opteron G4 AMD CPU models are gone, so update VM definitions that still use them.", replacement: "i440fx-rhel10.0 or q35 machine types", source: CONS10 },
  ],
  "10.1": [
    { kind: "Security", area: "Installer", title: "New fips=1 entry in the installer boot menu", text: "DVD and Boot ISO installs now offer a boot menu entry that sets fips=1, so you can install in FIPS mode without editing the kernel line.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "System management", title: "Soft reboots with systemd", text: "A soft reboot restarts only userspace, so you can apply updates such as openssl or glibc faster, but it does not apply kernel or firmware changes.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Hardware", title: "AI accelerator drivers from Red Hat", text: "NVIDIA CUDA and AMD ROCm drivers are built and signed by Red Hat, work with secure boot, and install through the new rhel-drivers tool.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Networking", title: "Per-interface IPv4 forwarding in NetworkManager", text: "You can turn IPv4 forwarding on or off per interface in a connection profile, without changing global sysctl settings.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Security", area: "Boot", title: "Signed shim for secure boot on x86_64 and aarch64", text: "A signed and updated shim lets RHEL 10 boot with secure boot enforced on Intel, AMD and 64-bit ARM systems.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Storage", title: "LVM RAID repair and multipathd socket file", text: "lvconvert --repair can reintegrate missing RAID devices after multiple failures, and multipathd now listens on a socket file that containers can bind-mount.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Cloud", title: "RHEL on Azure confidential VMs", text: "You can run RHEL confidential virtual machines on Microsoft Azure with full disk encryption through Confidential OS disk encryption.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Version update", area: "Containers", title: "Podman 5.6, Buildah 1.41, Skopeo 1.20", text: "The Container Tools meta-package is updated, and Podman gains REST API endpoints for managing OCI artifacts.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/new-features-and-enhancements" },
    { kind: "Removed", area: "Installer", title: "cockpit-composer removed", text: "The cockpit-composer web console plugin is gone; use cockpit-image-builder for image building from the web console.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/removed-features" },
    { kind: "Deprecated", area: "Security", title: "oqsprovider and liboqs deprecated", text: "The old post-quantum add-ons for OpenSSL 3.0 are deprecated; use the post-quantum support built into OpenSSL 3.5 instead.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.1_release_notes/deprecated-features" }
  ],
  "10.2": [
    { kind: "Security", area: "Security", title: "fapolicyd protected from SIGSTOP and ptrace", text: "A new SELinux module stops users from pausing or tracing fapolicyd, which could previously hang the system and force a reboot.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Security", area: "Security", title: "sshd can refuse delegated GSSAPI credentials", text: "Setting GSSAPIDelegatedCredentials to no in sshd_config makes the server refuse credential forwarding; the default stays yes for compatibility.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Edge", title: "FIDO Device Onboarding fully supported", text: "A new FDO client and servers (manufacturer, owner and rendezvous) are fully supported for onboarding edge devices.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Networking", title: "On-demand IPsec tunnels in NetworkManager", text: "NetworkManager-libreswan can keep a tunnel in listening mode after a failed start, so it still accepts incoming connections from the remote side.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Networking", title: "Nmstate can set alternative interface names", text: "You can assign extra names to network interfaces in Nmstate YAML, which makes configuration and support work easier to follow.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Filesystems", title: "Watchdog for fanotify permission hangs", text: "An optional, off-by-default watchdog logs which task caused a hang in fanotify permission events, so you need no crash dump to diagnose it.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Storage", title: "LVM persistent reservations on volume groups", text: "LVM can manage persistent reservations on a volume group, which controls access to shared block storage in clustered setups.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Enhancement", area: "Boot", title: "BLS snippets can point to unified kernel images", text: "Boot Loader Specification entries now accept an efi keyword that gives the path to a unified kernel image (UKI).", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Version update", area: "Web console", title: "Cockpit rebased to version 356", text: "The web console gains a health warning for unclean shutdowns, custom branding through branding.css, and editable timers.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/new-features-and-enhancements" },
    { kind: "Deprecated", area: "Containers", title: "bootc-image-builder deprecated", text: "bootc-image-builder stays supported for the life of RHEL 10, but you should move to the RHEL image builder (image-builder command).", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/10.2_release_notes/deprecated-features" }
  ],
  "10.3": [
    { kind: "Tech Preview", area: "AI", title: "Self-managed command-line assistant", text: "The command-line assistant can run on customer-hosted inference, for air-gapped or disconnected sites; this is a Developer Preview.", source: RH103 },
    { kind: "Version update", area: "Compilers", title: "GCC 16 and LLVM 22", text: "Updated compiler toolsets promise faster builds and more optimized binaries.", source: RH103 },
    { kind: "Version update", area: "Compilers", title: "Go 1.27 and Rust 1.97", text: "New Go and Rust toolsets arrive; Rust 1.97 brings memory-safety protections that help avoid common vulnerabilities.", source: RH103 },
    { kind: "Version update", area: "Dynamic languages", title: ".NET 11, Node.js 26 LTS and PHP 8.4", text: "Newer runtimes are available for application developers, with Node.js 26 being a long-term support release.", source: RH103 }
  ]
};

const MORE_RHEL8 = {
  "8.0": [
    { kind: "Security", area: "Security", title: "TLS 1.3 enabled by default", text: "TLS 1.3 is switched on in all major crypto libraries, giving faster connections and newer algorithms such as RSA-PSS and X25519.", source: RN8("8.0") },
    { kind: "Security", area: "Storage", title: "LUKS2 is the default disk encryption", text: "Encrypted volumes and the installer now use LUKS2, which adds metadata redundancy and a more flexible on-disk layout.", source: RN8("8.0") },
    { kind: "Enhancement", area: "Networking", title: "iptables-translate converts old rules", text: "New translate tools turn existing iptables and ip6tables rules into nftables equivalents, which eases moving to the new firewall framework.", source: RN8("8.0") },
    { kind: "Enhancement", area: "Desktop", title: "Wayland is the default display server", text: "GNOME and GDM now use Wayland instead of X.Org, though X.Org is still available and some features like multi-GPU do not work on Wayland.", source: RN8("8.0") },
    { kind: "Version update", area: "Compilers", title: "GCC 8.2 toolchain", text: "The system compiler moves to the GCC 8.2 series with many optimizations and new Leak and Undefined Behavior sanitizers.", source: RN8("8.0") },
    { kind: "Removed", area: "Infrastructure", title: "ntp removed, chrony only", text: "The ntp package is gone, and chrony is the only NTP implementation, so time-sync setups must be migrated.", source: RN8("8.0") },
    { kind: "Removed", area: "Filesystems", title: "Btrfs not supported", text: "Btrfs is unsupported in RHEL 8, and the installer and Kickstart no longer offer it as a file system.", source: RN8("8.0") },
    { kind: "Removed", area: "Desktop", title: "KDE Plasma removed", text: "All KDE packages are removed, so GNOME is the only supported desktop and there is no supported migration from KDE on RHEL 7.", source: RN8("8.0") }
  ],
  "8.1": [
    { kind: "Version update", area: "Security", title: "OpenSSH 8.0p1", text: "OpenSSH is rebased to 8.0p1, and ssh-keygen now defaults to 3072-bit RSA keys.", source: RN8("8.1") },
    { kind: "Security", area: "Identity", title: "SSSD enforces AD group policies", text: "SSSD now enforces Active Directory GPO access control by default, so check your GPOs before upgrading from RHEL 7.", source: RN8("8.1") },
    { kind: "Security", area: "Security", title: "libssh follows crypto policies", text: "The libssh client and server now load settings from the system-wide crypto policies automatically.", source: RN8("8.1") },
    { kind: "Enhancement", area: "Storage", title: "LUKS2 online re-encryption", text: "You can change keys or re-encrypt a LUKS2 device while it stays mounted and in use.", source: RN8("8.1") },
    { kind: "Enhancement", area: "High availability", title: "HA clusters up to 32 nodes", text: "Red Hat now supports RHEL high availability clusters of up to 32 full nodes, up from 16.", source: RN8("8.1") },
    { kind: "Enhancement", area: "Networking", title: "FRRouting replaces Quagga", text: "The new FRR stack supports BGP, OSPF, IS-IS, PIM and RIP, and replaces Quagga as the routing suite.", source: RN8("8.1") },
    { kind: "Enhancement", area: "Compilers", title: "GCC Toolset 9", text: "A new Application Stream provides newer compiler and development tools without replacing the system toolchain.", source: RN8("8.1") },
    { kind: "Tech Preview", area: "Networking", title: "systemd-resolved preview", text: "The systemd-resolved caching DNS resolver is available as an unsupported Technology Preview.", source: RN8("8.1") }
  ],
  "8.2": [
    { kind: "Security", area: "Compliance", title: "DISA STIG profile added", text: "The SCAP Security Guide now includes a DISA STIG profile and Kickstart file to check and harden systems.", source: RN8("8.2") },
    { kind: "Security", area: "Compliance", title: "oscap-podman scans containers", text: "The new oscap-podman tool scans containers and container images for security and compliance, like oscap-docker did on RHEL 7.", source: RN8("8.2") },
    { kind: "Security", area: "Security", title: "pam_faillock reads faillock.conf", text: "Account lockout settings can now live in /etc/security/faillock.conf instead of PAM files.", source: RN8("8.2") },
    { kind: "Security", area: "Filesystems", title: "SMB1 disabled in Samba by default", text: "Samba 4.11 raises the default minimum protocol from NT1 to SMB2_02, so old SMB1 clients are refused unless you re-enable it.", source: RN8("8.2") },
    { kind: "Enhancement", area: "Kernel", title: "Control Group v2 fully supported", text: "The unified cgroup v2 hierarchy is now a fully supported way to control and share system resources.", source: RN8("8.2") },
    { kind: "Enhancement", area: "Storage", title: "LVM dm-writecache option", text: "LVM cache volumes can now use the dm-writecache method as well as dm-cache.", source: RN8("8.2") },
    { kind: "Enhancement", area: "Web console", title: "Client certificate login", text: "Administrators can log in to the web console with a browser client certificate, such as from a smart card or YubiKey.", source: RN8("8.2") }
  ],
  "8.3": [
    { kind: "Security", area: "Security", title: "fapolicyd rebased to 1.0", text: "The application allowlist framework gets a trust file managed from the CLI, a smaller database and a syslog format option.", source: RN8("8.3") },
    { kind: "Security", area: "Kernel", title: "Intel TSX disabled by default", text: "The kernel turns off Intel Transactional Synchronization Extensions by default on CPUs that allow it, to improve security.", source: RN8("8.3") },
    { kind: "Security", area: "Compliance", title: "NIST 800-171 profile", text: "A new SCAP Security Guide profile helps harden systems that handle Controlled Unclassified Information.", source: RN8("8.3") },
    { kind: "Security", area: "Identity", title: "AD LDAP channel binding guidance", text: "Release notes explain how to configure SSSD and SASL so Active Directory stops flagging RHEL clients over LDAP signing and channel binding.", source: RN8("8.3") },
    { kind: "Enhancement", area: "Storage", title: "LVM manages VDO volumes", text: "VDO volumes can now be created and managed as native LVM logical volumes.", source: RN8("8.3") },
    { kind: "Enhancement", area: "Filesystems", title: "NFS nconnect multiple connections", text: "The nconnect mount option opens up to 16 parallel connections to an NFS server for better load balancing.", source: RN8("8.3") },
    { kind: "Enhancement", area: "Networking", title: "dracut uses NetworkManager in initrd", text: "The initial RAM disk now uses NetworkManager instead of shell scripts, avoiding problems such as duplicate DHCP requests.", source: RN8("8.3") }
  ],
  "8.4": [
    { kind: "Security", area: "Security", title: "fapolicyd RPM integrity plug-in", text: "A new RPM plug-in tells fapolicyd about files changed during package transactions, enabling integrity checking.", source: RN8("8.4") },
    { kind: "Security", area: "Kernel", title: "SLAB cache merging disabled", text: "The kernel no longer merges SLAB caches by default, improving allocator reliability and traceability.", source: RN8("8.4") },
    { kind: "Enhancement", area: "Containers", title: "podman auto-update", text: "Containers labeled for auto-update can be refreshed with podman auto-update, which pulls new images and restarts the systemd unit.", source: RN8("8.4") },
    { kind: "Enhancement", area: "Identity", title: "Passwordless sudo via GSSAPI", text: "The new pam_sss_gss module lets SSSD authenticate users to PAM-aware services such as sudo with Kerberos.", source: RN8("8.4") },
    { kind: "Enhancement", area: "System roles", title: "SSH client and crypto policy roles", text: "Supported system roles now configure SSH clients and system-wide crypto policies consistently across many hosts.", source: RN8("8.4") },
    { kind: "Enhancement", area: "Filesystems", title: "SMB Direct supported", text: "The SMB client now supports SMB Direct for fast file access over RDMA networks.", source: RN8("8.4") },
    { kind: "Enhancement", area: "Identity", title: "FIPS-mode IdM can trust AD", text: "An IdM domain running in FIPS mode can now form a cross-forest trust with Active Directory.", source: RN8("8.4") },
    { kind: "Bug fix", area: "High availability", title: "Corosync token timeout now 3 seconds", text: "The default corosync token timeout rises from 1 to 3 seconds to avoid premature failovers during network delays.", source: RN8("8.4") }
  ],
  "8.5": [
    { kind: "Enhancement", area: "Networking", title: "Multipath TCP fully supported", text: "MPTCP is now fully supported, letting connections survive network changes such as a phone moving from Wi-Fi to cellular.", source: RN8("8.5") },
    { kind: "Security", area: "Security", title: "CBC ciphers off in FUTURE policy", text: "The FUTURE crypto policy now disables CBC-mode ciphers, so components that follow it can no longer use them.", source: RN8("8.5") },
    { kind: "Enhancement", area: "Storage", title: "LVM system.devices file", text: "A list of allowed devices in /etc/lvm/devices/system.devices stops LVM from touching unwanted disks.", source: RN8("8.5") },
    { kind: "Enhancement", area: "Containers", title: "Default image signature verification", text: "Policy files for Red Hat registries now ship in containers-common, so podman image trust can verify signatures out of the box.", source: RN8("8.5") },
    { kind: "Enhancement", area: "Desktop", title: "Security classification at login", text: "The GDM login screen can show an overlay banner with the system's security classification before users sign in.", source: RN8("8.5") },
    { kind: "Enhancement", area: "Identity", title: "SSSD KCM renews Kerberos tickets", text: "The SSSD KCM service can automatically renew ticket-granting tickets once half their lifetime has passed.", source: RN8("8.5") },
    { kind: "Tech Preview", area: "Storage", title: "NVMe/TCP preview", text: "NVMe over TCP/IP networks is added as a Technology Preview, with the nvme-tcp and nvmet-tcp kernel modules.", source: RN8("8.5") },
    { kind: "Deprecated", area: "Security", id: "selinux-disable-config", title: "Disabling SELinux via config deprecated", text: "Using SELINUX=disabled in /etc/selinux/config is deprecated; in RHEL 9 it boots with SELinux on but no policy loaded.", source: RN8("8.5") }
  ],
  "8.6": [
    { kind: "Security", area: "Kernel", title: "eBPF limited to privileged users", text: "Red Hat enables eBPF by default for privileged users only, reducing exposure to bugs in the eBPF code.", source: RN8("8.6") },
    { kind: "Enhancement", area: "Filesystems", title: "RHEL 9 XFS images mountable", text: "RHEL 8.6 can mount RHEL 9 XFS images that use the bigtime and inobtcount features.", source: RN8("8.6") },
    { kind: "Enhancement", area: "Web console", title: "Smart card sudo and SSH", text: "IdM users can use a smart card in the web console to gain sudo privileges or connect to other hosts over SSH.", source: RN8("8.6") },
    { kind: "Enhancement", area: "System roles", title: "Firewall system role added", text: "A new firewall role lets administrators automate firewall settings on managed nodes with Ansible.", source: RN8("8.6") },
    { kind: "Enhancement", area: "Virtualization", title: "Windows 11 and Server 2022 guests", text: "Windows 11 and Windows Server 2022 are now supported as guest operating systems on KVM virtual machines.", source: RN8("8.6") },
    { kind: "Deprecated", area: "Filesystems", title: "NFSv3 over UDP disabled", text: "The NFS server no longer listens on a UDP socket by default, which only affects NFS version 3.", source: RN8("8.6") },
    { kind: "Deprecated", area: "Web servers", id: "mod-php", title: "mod_php deprecated", text: "The Apache mod_php module is still available but not enabled by default, and it is gone in RHEL 9.", source: RN8("8.6") }
  ],
  "8.7": [
    { kind: "Security", area: "Security", title: "NSS rejects very short RSA keys", text: "NSS raises the minimum RSA key size for all operations from 128 to 1023 bits.", source: RN8("8.7") },
    { kind: "Security", area: "Boot", title: "GRUB signed with new keys", text: "GRUB uses new signing keys, so IBM POWER systems with Secure Boot need updated firmware to keep booting.", source: RN8("8.7") },
    { kind: "Enhancement", area: "Web console", title: "Crypto policies in the web console", text: "You can now change the system-wide cryptographic policy level from the web console Overview page.", source: RN8("8.7") },
    { kind: "Enhancement", area: "Filesystems", title: "nfsrahead tool added", text: "The new nfsrahead tool lets you tune the readahead value of NFS mounts to improve read speed.", source: RN8("8.7") },
    { kind: "Enhancement", area: "Command line", title: "Cron random time ranges", text: "Cronie supports the ~ operator so a job can start at a random time within a chosen range.", source: RN8("8.7") },
    { kind: "Enhancement", area: "Identity", title: "AD trust with Windows Server 2022", text: "IdM can now form cross-forest trusts with Active Directory forests whose domain controllers run Windows Server 2022.", source: RN8("8.7") },
    { kind: "Removed", area: "Identity", title: "DES and 3DES Kerberos types removed", text: "Single-DES and triple-DES encryption types are removed from Kerberos packages for security reasons.", source: RN8("8.7") },
    { kind: "Deprecated", area: "Virtualization", title: "virt-manager deprecated", text: "Virtual Machine Manager is deprecated, with the web console intended as its replacement for managing VMs.", source: RN8("8.7") }
  ],
  "8.8": [
    { kind: "Enhancement", area: "Software management", title: "yum offline-upgrade", text: "A new command applies updates offline, with the system installing them during a reboot.", source: RN8("8.8") },
    { kind: "Security", area: "Security", title: "fapolicyd RPM database filter", text: "A new rpm-filter.conf file lets you choose which RPM-installed files go into the fapolicyd trust database.", source: RN8("8.8") },
    { kind: "Security", area: "Virtualization", title: "SEV-SNP for RHEL 8 guests", text: "RHEL 8 guests can use AMD SEV with Secure Nested Paging for stronger memory integrity protection.", source: RN8("8.8") },
    { kind: "Enhancement", area: "System roles", title: "Active Directory system role", text: "The new ad_integration role automates joining a RHEL system directly to an Active Directory domain.", source: RN8("8.8") },
    { kind: "Enhancement", area: "System roles", title: "rhc role for Insights and RHSM", text: "The new rhc role registers systems with Red Hat Subscription Management or Satellite and connects them to Insights.", source: RN8("8.8") },
    { kind: "Enhancement", area: "Containers", title: "Podman system role", text: "From Podman 4.2, a system role manages Podman configuration, containers and systemd services that run them.", source: RN8("8.8") },
    { kind: "Enhancement", area: "Containers", title: "Toolbox available", text: "Toolbox gives you a containerized command-line environment so troubleshooting tools stay off the host system.", source: RN8("8.8") },
    { kind: "Enhancement", area: "Containers", title: "Sigstore image signatures", text: "Podman 4.2 supports sigstore signatures stored in the registry beside the image, with no separate signature server.", source: RN8("8.8") }
  ],
  "8.9": [
    { kind: "Security", area: "Security", title: "fapolicyd shows denial rule numbers", text: "Denials now report the number of the rule that caused them, making fapolicyd problems easier to troubleshoot.", source: RN8("8.9") },
    { kind: "Security", area: "Dynamic languages", title: "Python tarfile safer by default", text: "Python tarfile extraction gets a filter argument, and the safe 'data' filter is the default to block CVE-2007-4559 path attacks.", source: RN8("8.9") },
    { kind: "Security", area: "Dynamic languages", title: "Perl HTTP::Tiny verifies TLS", text: "HTTP::Tiny now checks HTTPS certificates by default, fixing CVE-2023-31486.", source: RN8("8.9") },
    { kind: "Enhancement", area: "Cloud", title: "nm-cloud-setup supports AWS IMDSv2", text: "EC2 instances can use the more secure Instance Metadata Service version 2 with nm-cloud-setup.", source: RN8("8.9") },
    { kind: "Enhancement", area: "System roles", title: "PostgreSQL system role", text: "A new role installs, configures and tunes a PostgreSQL server through Ansible.", source: RN8("8.9") },
    { kind: "Enhancement", area: "System roles", title: "Keylime server system role", text: "A new role configures the Keylime verifier and registrar, a TPM-based remote attestation tool, on RHEL 9 systems.", source: RN8("8.9") },
    { kind: "Tech Preview", area: "Infrastructure", title: "TuneD socket API preview", text: "TuneD can be controlled over a UNIX socket as an alternative when D-Bus is unavailable.", source: RN8("8.9") },
    { kind: "Bug fix", area: "Identity", title: "IdM admin user can't be deleted", text: "Deleting the IdM admin user is now blocked, because removing it breaks the trust with Active Directory.", source: RN8("8.9") }
  ],
  "8.10": [
    { kind: "Security", area: "Networking", title: "NetworkManager mitigates TunnelVision", text: "NetworkManager can protect VPN profiles from CVE-2024-3661, where DHCP-supplied routes could send traffic outside the tunnel.", source: RN8("8.10") },
    { kind: "Security", area: "Identity", title: "bcrypt for local passwords", text: "You can switch local user password hashing to the bcrypt algorithm.", source: RN8("8.10") },
    { kind: "Version update", area: "Dynamic languages", title: "Node.js 22 module stream", text: "A new nodejs:22 module stream is available through a later advisory.", source: RN8("8.10") },
    { kind: "Enhancement", area: "System roles", title: "fapolicyd system role", text: "A new role lets you manage and configure the fapolicyd application control framework with Ansible playbooks.", source: RN8("8.10") },
    { kind: "Enhancement", area: "Web console", title: "Web console generates scripts", text: "The kdump configuration page can output Ansible and shell scripts to copy that configuration to many systems.", source: RN8("8.10") },
    { kind: "Enhancement", area: "Containers", title: "Podman SQLite backend supported", text: "With Podman 4.9, the SQLite database is fully supported and is the default for new RHEL 8.10 installs.", source: RN8("8.10") },
    { kind: "Enhancement", area: "Networking", title: "firewalld avoids needless rule flushes", text: "With the nftables backend and no direct rules, firewalld no longer wipes iptables rules, which improves coexistence with other software.", source: RN8("8.10") }
  ]
};

const VO = (v, file) => `https://github.com/openshift/openshift-docs/blob/enterprise-${v}/release_notes/${file || "ocp-" + v.replace(".", "-") + "-release-notes.adoc"}`;
const OCP = {
  blurb: "Red Hat OpenShift Container Platform is a Kubernetes platform that adds an operating system, installer, updates, networking, security and a web console. This range covers 4.13 (May 2023) to 5.0 (November 2026), from Kubernetes 1.26 to 1.36. It shows the move from RHEL 9 to RHEL 10 nodes, OLM v1, and many Tech Preview features reaching GA.",
  blurbSources: [VO("4.13"), VO("5.0")],
  tidbits: [
    { emoji: "🔢", title: "Kubernetes 1.26 to 1.36", text: "In this range, OpenShift moves from Kubernetes 1.26 (4.13) to 1.36 (5.0), about one Kubernetes version per OpenShift release.", source: VO("5.0") },
    { emoji: "🧪", title: "OLM v1 took four releases", text: "OLM v1 started as a Technology Preview in 4.14 and became generally available in 4.18. The older OLM was renamed OLM v0.", source: VO("4.18") },
    { emoji: "🐧", title: "RHCOS now on RHEL 10.2", text: "OpenShift 4.13 moved RHCOS to RHEL 9.2. OpenShift 5.0 uses RHEL 10.2 by default for new installations.", source: VO("5.0") },
    { emoji: "🧵", title: "Namespaces took three releases", text: "Linux user namespaces were Tech Preview in 4.17 and became generally available, enabled by default, in 4.20.", source: VO("4.20") },
    { emoji: "⚖️", title: "A new cgroup default", text: "New OpenShift 4.14 installations use cgroup v2 by default. Clusters installed before 4.14 keep cgroup v1 when upgraded.", source: VO("4.14") },
    { emoji: "🌐", title: "Log in through a browser", text: "OpenShift 4.14 added oc login --web, so you can authenticate in a browser without pasting an access token into the command line.", source: VO("4.14") },
    { emoji: "📦", title: "Deployments over DeploymentConfigs", text: "OpenShift deprecated DeploymentConfig objects in 4.14. They remain supported, but Red Hat recommends Deployment objects or another alternative for new installations.", source: VO("4.14") },
    { emoji: "🗄️", title: "The registry is optional", text: "Starting with OpenShift 4.14, the built-in Image Registry can be disabled during installation if you do not need it.", source: VO("4.14") },
    { emoji: "✋", title: "An upgrade needs a nod", text: "Every OpenShift 4.13 cluster needs an administrator acknowledgment before updating to 4.14, to help prevent problems with a removed Kubernetes API.", source: VO("4.14") },
    { emoji: "⏸️", title: "Installing older Operators", text: "OpenShift 4.14 lets you choose an older Operator version in the web console. Use manual update approval or it immediately updates to the latest version in its channel.", source: VO("4.14") },
    { emoji: "🕸️", title: "OpenShift SDN steps aside", text: "OpenShift SDN was deprecated in 4.14 and stopped being an option for new installations in 4.15. OVN-Kubernetes is an alternative.", source: VO("4.15") },
    { emoji: "💤", title: "A longer cluster nap", text: "OpenShift 4.18 extended the cluster hibernation window from 30 to 90 days while still expecting a successful recovery.", source: VO("4.18") }
  ],
  releases: [
    { version: "4.13", date: "2023-05-17", meta: [["Kubernetes", "1.26"], ["RHCOS", "RHEL 9.2"]],
      theme: "RHEL 9 based nodes, with cgroup v2 and crun now generally available.",
      features: [
        { title: "RHCOS now uses RHEL 9.2", area: "Platform", why: "Nodes get the newer RHEL 9.2 packages, kernel fixes and hardware support.", status: "GA", note: "Some kernel drivers are deprecated in RHEL 9.", source: VO("4.13") },
        { title: "RHCOS image layering is generally available", area: "Nodes", why: "You can add extra packages and content on top of the RHCOS base image, using a container image.", status: "GA", source: VO("4.13") },
        { title: "cgroup v2 and crun are generally available", area: "Nodes", why: "The newer Linux resource control and the faster crun runtime become supported choices.", status: "GA", source: VO("4.13") },
        { title: "Multi-architecture compute machines on AWS and Azure", area: "Installation", why: "One cluster can mix x86 and ARM compute nodes.", status: "GA", source: VO("4.13") },
        { title: "NUMA Resources Operator is generally available", area: "Nodes", why: "The scheduler can place latency-sensitive pods with awareness of NUMA topology.", status: "GA", source: VO("4.13") }
      ] },
    { version: "4.14", date: "2023-10-31", meta: [["Kubernetes", "1.27"], ["RHCOS", "RHEL 9.2"]],
      theme: "Optional components, OLM v1 preview and hosted control planes reach GA.",
      features: [
        { title: "More optional cluster capabilities", area: "Installation", why: "You can leave out Build, DeploymentConfig, ImageRegistry and MachineAPI to run a smaller cluster.", status: "GA", source: VO("4.14") },
        { title: "OLM v1 in Technology Preview", area: "Platform", why: "A new Operator lifecycle design based on new Operator and Catalog APIs, catalogd and operator-controller.", status: "Tech Preview", source: VO("4.14") },
        { title: "cgroup v2 is the default for new installs", area: "Nodes", why: "New clusters start on cgroup v2 with no extra setup.", status: "GA", source: VO("4.14") },
        { title: "Hosted control planes on bare metal and Virtualization", area: "Platform", why: "Control planes can run as pods on a management cluster, which saves nodes.", status: "GA", source: VO("4.14") },
        { title: "Log in with the browser using oc", area: "Developer", why: "The CLI can log in through the web console flow instead of a typed password.", status: "GA", shell: "oc login --web", source: VO("4.14") }
      ] },
    { version: "4.15", date: "2024-02-27", meta: [["Kubernetes", "1.28"], ["RHCOS", "RHEL 9.2"]],
      theme: "IPsec for north-south traffic and more optional pieces.",
      features: [
        { title: "OVN-Kubernetes IPsec for external traffic", area: "Networking", why: "Traffic between the cluster and external hosts can be encrypted with IPsec.", status: "GA", source: VO("4.15") },
        { title: "OLM is now an optional capability", area: "Installation", why: "Clusters that do not need Operators can skip installing OLM.", status: "GA", source: VO("4.15") },
        { title: "OLM v1 gets version ranges and an HTTP catalog API", area: "Platform", why: "You can describe which Operator versions are acceptable, not only one exact version.", status: "Tech Preview", source: VO("4.15") },
        { title: "Metrics Server in Technology Preview", area: "Observability", why: "Provides resource metrics for autoscaling without the full monitoring stack.", status: "Tech Preview", note: "Needs the TechPreviewNoUpgrade feature set.", source: VO("4.15") },
        { title: "ICSP, IDMS and ITMS can coexist", area: "Installation", why: "Image mirroring rules can be migrated step by step to the newer objects.", status: "GA", note: "ImageContentSourcePolicy is deprecated.", source: VO("4.15") }
      ] },
    { version: "4.16", date: "2024-06-27", meta: [["Kubernetes", "1.29"], ["RHCOS", "RHEL 9.4"]],
      theme: "Terraform out of the installer, network policy for admins, HCP on AWS.",
      features: [
        { title: "Cluster API replaces Terraform for installs", area: "Installation", why: "AWS, vSphere and Nutanix installs use Cluster API; GCP is a Tech Preview.", status: "GA", source: VO("4.16") },
        { title: "AdminNetworkPolicy is generally available", area: "Networking", why: "Cluster admins can set network rules that namespace owners cannot override.", status: "GA", source: VO("4.16") },
        { title: "Live migration from OpenShift SDN to OVN-Kubernetes", area: "Networking", why: "Limited live migration lets you leave OpenShift SDN without a full outage.", status: "GA", note: "OpenShift SDN blocks future major upgrades.", source: VO("4.16") },
        { title: "Hosted control planes are GA on AWS", area: "Platform", why: "Control planes can be hosted as pods for AWS-based clusters.", status: "GA", source: VO("4.16") },
        { title: "Metrics Server is generally available", area: "Observability", why: "Resource metrics for autoscaling are now supported.", status: "GA", source: VO("4.16") }
      ] },
    { version: "4.17", date: "2024-10-01", meta: [["Kubernetes", "1.30"], ["RHCOS", "RHEL 9.4"]],
      theme: "Network segmentation preview, user namespaces and node disruption policies.",
      features: [
        { title: "User-defined network segmentation", area: "Networking", why: "Pods can be placed on separate, isolated networks inside one cluster.", status: "Tech Preview", source: VO("4.17") },
        { title: "Node disruption policies are generally available", area: "Nodes", why: "You choose which machine config changes reboot nodes and which do not.", status: "GA", source: VO("4.17") },
        { title: "Linux user namespaces", area: "Security", why: "Container root can map to a non-root user on the host.", status: "Tech Preview", source: VO("4.17") },
        { title: "Sigstore image verification", area: "Security", why: "Cluster policy can require signed container images.", status: "Tech Preview", source: VO("4.17") },
        { title: "Cluster API installs on Azure and GCP", area: "Installation", why: "The Terraform replacement now covers more clouds.", status: "GA", source: VO("4.17") }
      ] },
    { version: "4.18", date: "2025-02-25", meta: [["Kubernetes", "1.31"], ["RHCOS", "RHEL 9.4"]],
      theme: "OLM v1 and user-defined networks reach general availability.",
      features: [
        { title: "OLM v1 is generally available", area: "Platform", why: "The new Operator lifecycle manager is a cluster capability enabled by default; the old one is now OLM v0.", status: "GA", yaml: "apiVersion: olm.operatorframework.io/v1\nkind: ClusterExtension\nmetadata:\n  name: pipelines-operator\nspec:\n  namespace: pipelines\n  serviceAccount:\n    name: pipelines-installer", note: "Shortened from the docs example; the docs also set a catalog source and package name.", source: VO("4.18") },
        { title: "User-defined network segmentation is GA", area: "Networking", why: "UserDefinedNetwork and ClusterUserDefinedNetwork objects isolate pod networks.", status: "GA", source: VO("4.18") },
        { title: "crun is the default container runtime", area: "Nodes", why: "New containers use crun instead of runC.", status: "GA", source: VO("4.18") },
        { title: "oc-mirror v2 is generally available", area: "Installation", why: "Mirroring for disconnected clusters gets a rewritten tool; v1 is deprecated.", status: "GA", shell: "oc mirror --v2 --help", source: VO("4.18") },
        { title: "Update recommendations from the CLI", area: "Updates", why: "Shows which update paths are recommended and why others are not.", status: "Tech Preview", shell: "oc adm upgrade recommend", source: VO("4.18") }
      ] },
    { version: "4.19", date: "2025-06-17", meta: [["Kubernetes", "1.32"], ["RHCOS", "RHEL 9.6"]],
      theme: "Image mode, Gateway API and BGP for user networks.",
      features: [
        { title: "Image mode for OpenShift is GA", area: "Nodes", why: "Build custom node images on the cluster, formerly called on-cluster layering.", status: "GA", source: VO("4.19") },
        { title: "Direct external OIDC authentication", area: "Security", why: "The cluster can trust an external OIDC provider without the built-in OAuth server.", status: "Tech Preview", source: VO("4.19") },
        { title: "Gateway API for ingress is GA", area: "Networking", why: "You can use the Kubernetes Gateway API in addition to Routes.", status: "GA", yaml: "apiVersion: gateway.networking.k8s.io/v1\nkind: GatewayClass\nmetadata:\n  name: openshift-default\nspec:\n  controllerName: openshift.io/gateway-controller/v1", source: VO("4.19") },
        { title: "BGP route advertisement for cluster UDNs", area: "Networking", why: "Cluster user-defined network routes can be advertised to the data center.", status: "GA", source: VO("4.19") },
        { title: "Local arbiter node", area: "Edge", why: "A small third node lets a two-node-plus-arbiter cluster keep quorum.", status: "Tech Preview", note: "Needs TechPreviewNoUpgrade and an arbiter pool in install-config.yaml.", source: VO("4.19") }
      ] },
    { version: "4.20", date: "2025-10-21", meta: [["Kubernetes", "1.33"], ["EUS", "Even-numbered release"]],
      theme: "Two-node edge clusters, user namespaces GA and signed images.",
      features: [
        { title: "Local arbiter node is generally available", area: "Edge", why: "Supports small clusters with two full nodes and one small arbiter.", status: "GA", source: VO("4.20") },
        { title: "Two-node cluster with fencing", area: "Edge", why: "Two nodes can run a cluster with fencing to handle failures.", status: "Tech Preview", source: VO("4.20") },
        { title: "Linux user namespaces are GA and on by default", area: "Security", why: "Pods get stronger isolation from the host, with new restricted-v3 and nested-container SCCs.", status: "GA", source: VO("4.20") },
        { title: "Sigstore image policies are generally available", area: "Security", why: "ClusterImagePolicy and ImagePolicy can enforce signed images.", status: "GA", source: VO("4.20") },
        { title: "Update recommend and status commands are GA", area: "Updates", why: "Plan an update and follow its progress from the CLI.", status: "GA", shell: "oc adm upgrade recommend\noc adm upgrade status", source: VO("4.20") }
      ] },
    { version: "4.21", date: "2026-02-03", meta: [["Kubernetes", "1.34"]],
      theme: "Image mode at install time and a default signed-image policy.",
      features: [
        { title: "Image mode OS configured at install time", area: "Installation", why: "Custom node images can be applied from the first boot.", status: "GA", source: VO("4.21") },
        { title: "Boot image management is GA on Azure and vSphere", area: "Nodes", why: "Boot images are updated along with the cluster.", status: "GA", source: VO("4.21") },
        { title: "DRA GPU allocation is generally available", area: "Nodes", why: "Dynamic resource allocation lets pods request GPUs through claims.", status: "GA", source: VO("4.21") },
        { title: "Default cluster image policy", area: "Security", why: "A default openshift policy is active, verifying signatures for OpenShift images.", status: "GA", note: "A pre-existing openshift policy makes the cluster Upgradeable=False.", source: VO("4.21") },
        { title: "VolumeAttributesClass is generally available", area: "Storage", why: "Change volume settings like performance after creation, on EBS and GCP PD.", status: "GA", source: VO("4.21") }
      ] },
    { version: "4.22", date: "2026-06-09", meta: [["Kubernetes", "1.35"], ["RHCOS", "RHEL 9.8 (10.2 Tech Preview)"]],
      theme: "AI diagnostics, RHEL 10 preview and BGP EVPN networking.",
      features: [
        { title: "MCP server for OpenShift", area: "Observability", why: "An AI tool that helps diagnose cluster problems through an MCP-capable client.", status: "Tech Preview", source: VO("4.22") },
        { title: "Install a cluster on RHEL 10", area: "Installation", why: "Try RHEL 10 as the base image of all machines.", status: "Tech Preview", yaml: "featureSet: TechPreviewNoUpgrade\nosImageStream: rhel-10", note: "Set in install-config.yaml.", source: VO("4.22") },
        { title: "BGP EVPN for cluster user-defined networks", area: "Networking", why: "Overlay networks can join the data center EVPN fabric.", status: "GA", source: VO("4.22") },
        { title: "Boot images for control plane nodes are GA", area: "Nodes", why: "Control plane boot images now update with the cluster, as workers do.", status: "GA", source: VO("4.22") },
        { title: "New OLM v1 APIs for extensions", area: "Platform", why: "deploymentConfig customizes Operator pods and ClusterObjectSet gives phased rollouts.", status: "Tech Preview", source: VO("4.22") }
      ] },
    { version: "5.0", date: "2026-11-03", meta: [["Kubernetes", "1.36"], ["RHCOS", "RHEL 10.2"]],
      theme: "First 5.x release: RHEL 10.2 nodes and quantum-safe TLS.",
      features: [
        { title: "RHCOS uses RHEL 10.2 by default", area: "Platform", why: "New installs get RHEL 10.2; RHEL 9.x nodes are deprecated and go away in 5.3.", status: "GA", note: "Mixing RHEL 9.x and 10.2 nodes is not supported.", yaml: "osImageStream: rhel-10", source: VO("5.0") },
        { title: "Quantum-safe key exchange with ML-KEM", area: "Security", why: "Go TLS servers can negotiate X25519MLKEM768 to resist future quantum attacks.", status: "GA", note: "Not FIPS-approved; ignored in FIPS mode.", source: VO("5.0") },
        { title: "MCP server for OpenShift is GA", area: "Observability", why: "AI-assisted, read-only diagnosis with a lifecycle operator and more toolsets.", status: "GA", source: VO("5.0") },
        { title: "Selectable etcd database size", area: "Platform", why: "Busy clusters can raise the etcd quota from 8 GiB up to 16 GiB.", status: "GA", note: "The increase cannot be reversed.", source: VO("5.0") },
        { title: "Advanced direct authentication is GA", area: "Security", why: "Custom OIDC discovery URLs and CEL claim rules no longer need TechPreviewNoUpgrade.", status: "GA", source: VO("5.0") }
      ] }
  ],
  more: {
    "4.13": [
      { kind: "Security", area: "Security", title: "AES-GCM etcd encryption", text: "etcd can be encrypted with AES-GCM, with keys rotated weekly.", source: VO("4.13") },
      { kind: "Enhancement", area: "Nodes", title: "Graceful node shutdown", text: "Pods get time to stop cleanly when a node shuts down, set through KubeletConfig.", source: VO("4.13") },
      { kind: "Tech Preview", area: "Observability", title: "Metrics collection profiles", text: "Choose how many metrics the monitoring stack collects.", source: VO("4.13") },
      { kind: "Enhancement", area: "Installation", title: "Single-node installs on AWS", text: "You can install single-node OpenShift on AWS.", source: VO("4.13") },
      { kind: "Enhancement", area: "Networking", title: "MetalLB pool assignment", text: "MetalLB IP address pools can be assigned to specific namespaces and services.", source: VO("4.13") },
      { kind: "Deprecated", area: "Installation", title: "ImageContentSourcePolicy", text: "Use ImageDigestMirrorSet or ImageTagMirrorSet instead.", source: VO("4.13") },
      { kind: "Deprecated", area: "Installation", title: "Red Hat Virtualization", text: "RHV as a host platform for OpenShift is deprecated.", source: VO("4.13") }
    ],
    "4.14": [
      { kind: "Enhancement", area: "Networking", title: "Ingress Node Firewall Operator", text: "The Ingress Node Firewall Operator is generally available.", source: VO("4.14") },
      { kind: "Enhancement", area: "Installation", title: "Azure AD Workload Identity", text: "Installs can use Azure AD Workload Identity.", source: VO("4.14") },
      { kind: "Security", area: "Security", title: "SCC preemption prevention", text: "Security context constraint handling stops preemption by custom constraints.", source: VO("4.14") },
      { kind: "Enhancement", area: "Updates", title: "oc adm release extract options", text: "New --included and --install-config options select what to extract; --cloud is deprecated.", source: VO("4.14") },
      { kind: "Tech Preview", area: "Networking", title: "Admin network policy", text: "AdminNetworkPolicy appears as a Technology Preview.", source: VO("4.14") },
      { kind: "Deprecated", area: "Networking", title: "OpenShift SDN", text: "OpenShift SDN is deprecated as of 4.14.", source: VO("4.14") },
      { kind: "Deprecated", area: "Developer", title: "DeploymentConfig", text: "DeploymentConfig objects are deprecated; use Deployment instead.", source: VO("4.14") },
      { kind: "Removed", area: "Platform", title: "LatencySensitive feature set", text: "Support for the LatencySensitive feature set is removed.", source: VO("4.14") }
    ],
    "4.15": [
      { kind: "Enhancement", area: "Installation", title: "AWS Outposts and Wavelength Zones", text: "Clusters can use AWS Outposts and Wavelength Zones.", source: VO("4.15") },
      { kind: "Tech Preview", area: "Nodes", title: "MCO node status", text: "The Machine Config Operator reports node update status in more detail.", source: VO("4.15") },
      { kind: "Enhancement", area: "Nodes", title: "/dev/fuse for unprivileged pods", text: "Unprivileged pods can use /dev/fuse.", source: VO("4.15") },
      { kind: "Tech Preview", area: "Storage", title: "SELinux relabeling by mount option", text: "Volumes can be relabeled for SELinux through mount options.", source: VO("4.15") },
      { kind: "Tech Preview", area: "Installation", title: "iSCSI boot", text: "Nodes can boot from iSCSI storage.", source: VO("4.15") },
      { kind: "Deprecated", area: "Networking", title: "OpenShift SDN for new installs", text: "OpenShift SDN is no longer an option for new installations.", source: VO("4.15") },
      { kind: "Removed", area: "Installation", title: "Kuryr on OpenStack", text: "Installing clusters on Red Hat OpenStack with Kuryr is removed.", source: VO("4.15") }
    ],
    "4.16": [
      { kind: "Tech Preview", area: "Nodes", title: "On-cluster RHCOS image layering", text: "Layered node images can be built on the cluster.", source: VO("4.16") },
      { kind: "Tech Preview", area: "Nodes", title: "Node disruption policies", text: "Control which machine config changes require a reboot.", source: VO("4.16") },
      { kind: "Enhancement", area: "Nodes", title: "Prune rendered machine configs", text: "A new oc adm prune renderedmachineconfigs command removes old rendered configs.", source: VO("4.16") },
      { kind: "Tech Preview", area: "Updates", title: "oc adm upgrade status", text: "A CLI command shows update progress.", source: VO("4.16") },
      { kind: "Tech Preview", area: "Installation", title: "oc-mirror v2", text: "A rewrite of the mirroring plugin appears as a Technology Preview.", source: VO("4.16") },
      { kind: "Deprecated", area: "Nodes", title: "cgroup v1", text: "Linux cgroup v1 is deprecated.", source: VO("4.16") },
      { kind: "Deprecated", area: "Platform", title: "PatternFly 4", text: "PatternFly 4 is deprecated for console plugins.", source: VO("4.16") },
      { kind: "Version update", area: "Platform", title: "RHEL 9.4 base", text: "RHCOS moves to RHEL 9.4 packages.", source: VO("4.16") }
    ],
    "4.17": [
      { kind: "Enhancement", area: "Observability", title: "Insights Rapid Recommendations", text: "Insights can deliver new recommendations without waiting for a release.", source: VO("4.17") },
      { kind: "Enhancement", area: "Edge", title: "Image-based installation for SNO", text: "Single-node clusters can be installed from a prebuilt image.", source: VO("4.17") },
      { kind: "Security", area: "Security", title: "Automatic etcd signer rotation", text: "The etcd signer certificate is rotated automatically.", source: VO("4.17") },
      { kind: "Tech Preview", area: "Networking", title: "eBPF manager Operator", text: "An Operator to manage eBPF programs is a Technology Preview.", source: VO("4.17") },
      { kind: "Enhancement", area: "Networking", title: "New default masquerade subnet", text: "The default masquerade subnet is now 169.254.0.0/17.", source: VO("4.17") },
      { kind: "Removed", area: "Networking", title: "OpenShift SDN", text: "The OpenShift SDN network plugin is no longer supported.", source: VO("4.17") },
      { kind: "Removed", area: "Platform", title: "RukPak", text: "RukPak is removed; OLM v1 relies on other components.", source: VO("4.17") }
    ],
    "4.18": [
      { kind: "Enhancement", area: "Updates", title: "Cluster hibernation", text: "Clusters can be hibernated for up to 90 days and shut down for up to a year.", source: VO("4.18") },
      { kind: "Enhancement", area: "Installation", title: "Four or five control plane nodes", text: "The Agent-based Installer accepts 4 or 5 control plane nodes.", source: VO("4.18") },
      { kind: "Enhancement", area: "Nodes", title: "AWS boot images", text: "Boot image updates are generally available on AWS.", source: VO("4.18") },
      { kind: "Enhancement", area: "Developer", title: "cluster-compare plugin", text: "An oc plugin compares a cluster against a reference configuration.", source: VO("4.18") },
      { kind: "Enhancement", area: "Storage", title: "CIFS/SMB CSI driver", text: "The CIFS/SMB CSI driver is generally available.", source: VO("4.18") },
      { kind: "Security", area: "Security", title: "OIDC signer key rotation", text: "ccoctl can rotate the OIDC signer key.", source: VO("4.18") },
      { kind: "Removed", area: "Storage", title: "Shared Resource CSI Driver", text: "The driver is removed; use Builds for Red Hat OpenShift 1.1.", source: VO("4.18") }
    ],
    "4.19": [
      { kind: "Tech Preview", area: "Nodes", title: "Dynamic Accelerator Slicer", text: "GPU partitioning is available as a Technology Preview.", source: VO("4.19") },
      { kind: "Enhancement", area: "Nodes", title: "Boot image management default", text: "Boot image management is on by default for GCP and AWS.", source: VO("4.19") },
      { kind: "Security", area: "Security", title: "TLS 1.3 Modern profile", text: "The control plane can use the TLS 1.3 Modern profile.", source: VO("4.19") },
      { kind: "Tech Preview", area: "Security", title: "External Secrets Operator", text: "The External Secrets Operator is a Technology Preview.", source: VO("4.19") },
      { kind: "Enhancement", area: "Observability", title: "Metrics collection profiles", text: "Collection profiles are generally available.", source: VO("4.19") },
      { kind: "Version update", area: "Observability", title: "Prometheus v3", text: "Monitoring moves to Prometheus v3.", source: VO("4.19") },
      { kind: "Version update", area: "Platform", title: "PatternFly 6", text: "The web console moves to PatternFly 6.", source: VO("4.19") },
      { kind: "Removed", area: "Nodes", title: "cgroup v1", text: "cgroup v1 is removed; configure cgroup v2 before upgrading.", source: VO("4.19") }
    ],
    "4.20": [
      { kind: "Enhancement", area: "Nodes", title: "In-place pod resize", text: "Pod CPU and memory can be resized without restarting.", source: VO("4.20") },
      { kind: "Enhancement", area: "Nodes", title: "OCI image volume mount", text: "Pods can mount an OCI image as a volume.", source: VO("4.20") },
      { kind: "Tech Preview", area: "Nodes", title: "DRA GPU allocation", text: "Pods can request GPUs through dynamic resource allocation.", source: VO("4.20") },
      { kind: "Security", area: "Security", title: "Hitless TLS certificate rotation", text: "TLS certificates rotate without dropping connections.", source: VO("4.20") },
      { kind: "Enhancement", area: "Networking", title: "BGP via FRRConfiguration", text: "The Cluster Network Operator configures BGP using FRRConfiguration.", source: VO("4.20") },
      { kind: "Enhancement", area: "Storage", title: "Volume populators GA", text: "Volume populators are generally available.", source: VO("4.20") },
      { kind: "Enhancement", area: "Developer", title: "Software catalog", text: "The software catalog replaces OperatorHub in the web console.", source: VO("4.20") },
      { kind: "Deprecated", area: "Platform", title: "Cluster Samples Operator", text: "The Cluster Samples Operator is deprecated.", source: VO("4.20") }
    ],
    "4.21": [
      { kind: "Security", area: "Security", title: "Sigstore BYOPKI is GA", text: "You can verify signatures using your own public key infrastructure.", source: VO("4.21") },
      { kind: "Enhancement", area: "Nodes", title: "Automatic system-reserved resources", text: "System-reserved CPU and memory are calculated automatically.", source: VO("4.21") },
      { kind: "Enhancement", area: "Nodes", title: "In-place VPA updates", text: "Vertical Pod Autoscaler supports the InPlaceOrRecreate mode.", source: VO("4.21") },
      { kind: "Enhancement", area: "Platform", title: "OLM v1 webhooks", text: "OLM v1 supports Operators that ship webhooks.", source: VO("4.21") },
      { kind: "Enhancement", area: "Edge", title: "ClusterInstance replaces SiteConfig", text: "SiteConfig support is removed in favor of ClusterInstance.", source: VO("4.21") },
      { kind: "Tech Preview", area: "Platform", title: "etcd eventTTLMinutes", text: "You can set how long etcd keeps events.", source: VO("4.21") },
      { kind: "Deprecated", area: "Installation", title: "Fujitsu iRMC driver", text: "The iRMC BMC driver is deprecated; use redfish or ipmi.", source: VO("4.21") },
      { kind: "Removed", area: "Nodes", title: "Swap memory support", text: "Configuring swap memory is no longer available.", source: VO("4.21") }
    ],
    "4.22": [
      { kind: "Security", area: "Networking", title: "NetworkPolicy for the CVO namespace", text: "A new policy denies traffic for pods that are not host-networked in openshift-cluster-version.", source: VO("4.22") },
      { kind: "Enhancement", area: "Edge", title: "Network reconfiguration for SNO", text: "Single-node clusters can change IPs, gateways, VLANs and DNS without redeployment.", source: VO("4.22") },
      { kind: "Enhancement", area: "Networking", title: "HAProxy Dynamic Configuration Manager GA", text: "HAProxy can be updated through a domain socket without a reload.", source: VO("4.22") },
      { kind: "Security", area: "Security", title: "Image pull credential verification", text: "The kubelet can re-check credentials before using cached images.", source: VO("4.22") },
      { kind: "Enhancement", area: "Installation", title: "Bare metal as a service is GA", text: "You can manage external bare-metal hosts with the Metal3 API.", source: VO("4.22") },
      { kind: "Version update", area: "Platform", title: "RHCOS uses RHEL 9.8", text: "RHCOS moves to RHEL 9.8 packages.", source: VO("4.22") },
      { kind: "Deprecated", area: "Nodes", title: "runC runtime", text: "The runC container runtime is deprecated.", source: VO("4.22") },
      { kind: "Removed", area: "Nodes", title: "Dynamic Accelerator Slicer", text: "DAS is removed in favor of DRA partitionable devices.", source: VO("4.22") }
    ],
    "5.0": [
      { kind: "Enhancement", area: "Networking", title: "Selectable HAProxy version", text: "IngressController can pin HAProxy 2.8 or 3.2 with spec.haproxyVersion.", source: VO("5.0") },
      { kind: "Enhancement", area: "Platform", title: "OLM v1 uses cluster-admin rights", text: "You no longer need a service account for each cluster extension.", source: VO("5.0") },
      { kind: "Enhancement", area: "Operators", title: "Operator Update Planner", text: "The console shows support phase and compatibility for OLM v0 Operators.", source: VO("5.0") },
      { kind: "Enhancement", area: "Nodes", title: "DRA partitionable devices GA", text: "Splitting GPUs into logical instances for DRA is generally available.", source: VO("5.0") },
      { kind: "Tech Preview", area: "Security", title: "Configurable platform PKI", text: "A PKI resource sets key algorithms and sizes for platform certificates.", source: VO("5.0") },
      { kind: "Deprecated", area: "Platform", title: "RHCOS 9.x", text: "RHCOS 9.x is deprecated and will be removed in 5.3.", source: VO("5.0") },
      { kind: "Deprecated", area: "Developer", title: "Helm v3 CLI", text: "Helm v3 is not available in 5.1 and later.", source: VO("5.0") },
      { kind: "Removed", area: "Nodes", title: "Node Observability Operator", text: "This Technology Preview Operator is removed.", source: VO("5.0") }
    ]
  }
};

window.DATA = {
  names: { rhel8: "Red Hat Enterprise Linux 8", rhel: "Red Hat Enterprise Linux 9", rhel10: "Red Hat Enterprise Linux 10", ocpv: "OpenShift Virtualization" },
  blurbs: {
    rhel8: RHEL8.blurb,
    rhel: "RHEL 9 (codename Plow) is the first major release built from CentOS Stream. It runs the 5.14 kernel for its whole life and has had a minor release every May and November since 2022. Full support runs to May 2027 and maintenance to May 2032.",
    rhel10: "RHEL 10 (codename Coughlan) comes from CentOS Stream 10, which branched from Fedora 40. It runs the 6.12 kernel, requires x86-64-v3 CPUs, drops the X.Org server and VNC, and brings post-quantum cryptography. Full support runs to May 2030 and maintenance to May 2035.",
    ocpv: "OpenShift Virtualization runs KVM virtual machines next to containers on OpenShift, built on the upstream KubeVirt project. From 4.13 its nodes run RHCOS on RHEL 9, so every release here is a RHEL 9-era release.",
  },
  blurbSources: {
    rhel8: [RN8("8.0"), LIFE, WIKI],
    rhel: [RN("9.0"), LIFE, WIKI],
    rhel10: [RN10("10.0"), LIFE, WIKI],
    ocpv: [KV, VN413],
  },

  rhel8: RHEL8.releases,

  rhel: [
    {
      version: "9.0", date: "2022-05-17", meta: [["Kernel", "5.14.0-70"], ["Upstream", "CentOS Stream 9"]],
      theme: "A new foundation: secure by default, a modern desktop and a refreshed toolchain.",
      features: [
        { title: "SHA-1 is restricted in the DEFAULT crypto policy", area: "Security", status: "GA",
          why: "Legacy SHA-1 signatures stop working unless you opt in, which pushes your environment toward modern cryptography without any extra hardening work.",
          shell: `# See the active system-wide policy\nupdate-crypto-policies --show\n\n# Only if a legacy system still needs SHA-1 signatures\nsudo update-crypto-policies --set DEFAULT:SHA1`,
          ansible: `- hosts: legacy_partners\n  become: true\n  vars:\n    crypto_policies_policy: "DEFAULT:SHA1"\n  roles:\n    - rhel-system-roles.crypto_policies`,
          source: RN("9.0") },
        { title: "OpenSSL 3.0 and OpenSSH 8.7, with scp using SFTP", area: "Security", status: "GA",
          why: "The TLS and SSH stack is the baseline for the next ten years. scp now uses the SFTP protocol underneath instead of the old SCP/RCP protocol.",
          shell: `openssl version\nssh -V\n\n# Fall back to the legacy SCP protocol for an old server\nscp -O file.tar old-host:/tmp/`,
          source: RN("9.0") },
        { title: "Wayland and PipeWire by default (GNOME 40)", area: "Desktop", status: "GA",
          why: "Wayland is now the default display session and PipeWire replaces PulseAudio and JACK, so workstation users get a single, modern graphics and audio stack.",
          note: "On by default for new installs. Pick \"GNOME on Xorg\" on the login screen if an application still needs X11.",
          source: RN("9.0") },
        { title: "NetworkManager keyfiles are the default profile format", area: "Networking", status: "GA",
          why: "New connection profiles are stored as keyfiles under /etc/NetworkManager/system-connections and ifcfg files are on their way out, so it's time to manage networking with nmcli or the network system role.",
          shell: `nmcli connection add type ethernet con-name lan ifname eth0 \\\n  ipv4.method manual ipv4.addresses 192.0.2.10/24 ipv4.gateway 192.0.2.1\nls /etc/NetworkManager/system-connections/`,
          ansible: `- hosts: all\n  become: true\n  vars:\n    network_connections:\n      - name: lan\n        interface_name: eth0\n        type: ethernet\n        ip:\n          address: ["192.0.2.10/24"]\n          gateway4: 192.0.2.1\n  roles:\n    - rhel-system-roles.network`,
          source: RN("9.0") },
        { title: "WireGuard VPN", area: "Networking", status: "Tech Preview",
          why: "A small, fast kernel VPN that is easier to reason about than IPsec. In 9.0 it's a preview for labs, not for production.",
          shell: `sudo dnf install wireguard-tools\nwg genkey | tee private.key | wg pubkey > public.key`,
          source: RN("9.0") },
        { title: "Fresh toolchain: Python 3.9, GCC 11, glibc 2.34, Node.js 16, PHP 8.0, Ruby 3.0", area: "Developers", status: "GA",
          why: "These are the default language runtimes for the whole RHEL 9 life cycle. Newer versions arrive alongside them in later minor releases.",
          shell: `sudo dnf install python3 gcc nodejs php ruby\npython3 --version`,
          ansible: `- hosts: all\n  become: true\n  tasks:\n    - name: Base developer runtimes\n      ansible.builtin.dnf:\n        name: [python3, gcc, nodejs, php, ruby]\n        state: present`,
          source: RN("9.0") },
      ],
    },
    {
      version: "9.1", date: "2022-11-15", meta: [["Kernel", "5.14.0-162"]],
      theme: "Prove what's running: attestation, smoother encryption and new language streams.",
      features: [
        { title: "Keylime remote attestation", area: "Security", status: "GA",
          why: "Uses the TPM to keep checking that hosts boot and run what you expect, and flags a node whose integrity drifts.",
          shell: `# On the attestation server\nsudo dnf install keylime-verifier keylime-registrar keylime-tenant\nsudo systemctl enable --now keylime_verifier keylime_registrar`,
          source: RN("9.1") },
        { title: "SELinux userspace 3.4 with parallel relabeling", area: "Security", status: "GA",
          why: "Relabeling a large filesystem can use every CPU core, so recovering from label drift no longer takes ages.",
          shell: `# Relabel on next boot using all CPUs\nsudo fixfiles -T 0 onboot`,
          source: RN("9.1") },
        { title: "Clevis unlocks LUKS volumes late in boot", area: "Security", status: "GA",
          why: "Network-Bound Disk Encryption (NBDE) can unlock data volumes after boot, not just the root disk, so encrypted data disks need no manual passphrase.",
          shell: `sudo dnf install clevis-systemd\nsudo systemctl enable clevis-luks-askpass.path\nsudo clevis luks bind -d /dev/sdb1 tang '{"url":"http://tang.example.com"}'`,
          ansible: `- hosts: dbservers\n  become: true\n  vars:\n    nbde_client_bindings:\n      - device: /dev/sdb1\n        encryption_password: "{{ vault_luks_password }}"\n        servers:\n          - http://tang.example.com\n  roles:\n    - rhel-system-roles.nbde_client`,
          source: RN("9.1") },
        { title: "New streams: PHP 8.1, Ruby 3.1, Node.js 18", area: "Developers", status: "GA",
          why: "Application Streams let you move to newer runtimes without leaving the stable base OS.",
          shell: `sudo dnf module list php\nsudo dnf module enable php:8.1 -y\nsudo dnf install php`,
          ansible: `- hosts: web\n  become: true\n  tasks:\n    - ansible.builtin.dnf:\n        name: "@php:8.1/common"\n        state: present`,
          source: RN("9.1") },
        { title: "IdM sign-in through an external identity provider", area: "Identity", status: "Tech Preview",
          why: "IdM users can authenticate against an OAuth 2.0 provider such as Keycloak or Azure AD, which links Linux logins to your corporate SSO.",
          shell: `# On an IdM server (Technology Preview)\nipa idp-add --help\nipa user-mod alice --user-auth-type=idp`,
          source: RN("9.1") },
        { title: "Image builder: GCP upload and pushing to a container registry", area: "Image builder", status: "GA",
          why: "Builds a golden image once and sends it straight to the cloud or a registry, so there are no hand-made templates.",
          shell: `sudo dnf install osbuild-composer composer-cli\nsudo systemctl enable --now osbuild-composer.socket\ncomposer-cli compose types`,
          source: RN("9.1") },
      ],
    },
    {
      version: "9.2", date: "2023-05-10", meta: [["Kernel", "5.14.0-284"], ["Fun fact", "Base of RHCOS in OCP 4.13"]],
      theme: "Containers as services: Quadlet arrives, alongside Python 3.11 and a podman system role.",
      features: [
        { title: "Podman Quadlet", area: "Containers", status: "Tech Preview",
          why: "You describe a container in a small unit file and systemd runs it, restarts it and orders it. You no longer need podman generate systemd.",
          shell: `mkdir -p ~/.config/containers/systemd\ncat > ~/.config/containers/systemd/web.container <<'EOF'\n[Container]\nImage=registry.access.redhat.com/ubi9/httpd-24\nPublishPort=8080:8080\n\n[Install]\nWantedBy=default.target\nEOF\nsystemctl --user daemon-reload\nsystemctl --user start web.service`,
          ansible: `- hosts: apphosts\n  tasks:\n    - name: Create a Quadlet for httpd\n      containers.podman.podman_container:\n        name: web\n        image: registry.access.redhat.com/ubi9/httpd-24\n        ports: ["8080:8080"]\n        state: quadlet`,
          source: RN("9.2") },
        { title: "Python 3.11, nginx 1.22 and PostgreSQL 15", area: "Developers", status: "GA",
          why: "Python 3.11 is much faster than 3.9 and installs alongside it, so applications can move over gradually.",
          shell: `sudo dnf install python3.11\npython3.11 -m venv .venv\nsudo dnf module enable postgresql:15 -y`,
          ansible: `- hosts: all\n  become: true\n  tasks:\n    - ansible.builtin.dnf:\n        name: python3.11\n        state: present`,
          source: RN("9.2") },
        { title: "podman system role and sigstore signatures", area: "Automation", status: "GA",
          why: "Container workloads are managed the same way as the rest of the OS, and image signatures can be checked with Fulcio and Rekor.",
          ansible: `- hosts: apphosts\n  become: true\n  vars:\n    podman_kube_specs:\n      - state: started\n        kube_file_src: app.yml\n  roles:\n    - rhel-system-roles.podman`,
          source: RN("9.2") },
        { title: "Web console: NBDE for the root disk and crypto subpolicies", area: "Web console", status: "GA",
          why: "Teams that prefer a GUI can set up hardening tasks like network-bound disk unlock and crypto subpolicies with clicks.",
          shell: `sudo dnf install cockpit\nsudo systemctl enable --now cockpit.socket\nsudo firewall-cmd --permanent --add-service=cockpit && sudo firewall-cmd --reload`,
          source: RN("9.2") },
      ],
    },
    {
      version: "9.3", date: "2023-11-07", meta: [["Kernel", "5.14.0-362"]],
      theme: "Toolchains and trust: GCC 13, Node.js 20, Java 21 and attestation you can automate.",
      features: [
        { title: "GCC Toolset 13, Node.js 20, Redis 7 and Java 21", area: "Developers", status: "GA",
          why: "Current compilers and runtimes are supported on a stable base, so you don't need to build them yourself.",
          shell: `sudo dnf install gcc-toolset-13\nscl enable gcc-toolset-13 -- gcc --version\nsudo dnf module enable nodejs:20 -y && sudo dnf install nodejs`,
          source: RN("9.3") },
        { title: "Keylime 7.3 and a keylime system role", area: "Security", status: "GA",
          why: "Attestation servers can be deployed from a playbook instead of a manual checklist.",
          ansible: `- hosts: attestation\n  become: true\n  roles:\n    - rhel-system-roles.keylime_server\n  # role variables: /usr/share/doc/rhel-system-roles/keylime_server/`,
          source: RN("9.3") },
        { title: "Extended Master Secret (RFC 7627) for TLS 1.2 in FIPS mode", area: "Compliance", status: "GA",
          why: "Matches FIPS 140-3 requirements for TLS 1.2, which matters for government and regulated workloads.",
          shell: `fips-mode-setup --check\nupdate-crypto-policies --show`,
          source: RN("9.3") },
        { title: "Image builder: minimal-raw, edge-vsphere and edge-ami", area: "Image builder", status: "GA",
          why: "Adds small, purpose-built images for edge devices, VMware and AWS (with UEFI boot), all from one blueprint.",
          shell: `composer-cli compose types\ncomposer-cli compose start my-blueprint minimal-raw`,
          source: RN("9.3") },
        { title: "grub2-mkconfig keeps your kernel arguments", area: "Boot", status: "GA",
          why: "Regenerating GRUB no longer silently drops custom kernel command lines in BLS entries.",
          shell: `sudo grubby --update-kernel=ALL --args="mitigations=auto"\nsudo grubby --info=DEFAULT`,
          source: RN("9.3") },
      ],
    },
    {
      version: "9.4", date: "2024-04-30", meta: [["Kernel", "5.14.0-427"]],
      theme: "The arrival of image mode, plus ARM virtualization and passwordless login.",
      features: [
        { title: "Image mode for RHEL (bootc)", area: "Image mode", status: "Tech Preview",
          why: "You build the operating system like a container image and update hosts by pulling a new image, with atomic upgrades and rollback.",
          shell: `cat > Containerfile <<'EOF'\nFROM registry.redhat.io/rhel9/rhel-bootc:9.4\nRUN dnf -y install httpd && systemctl enable httpd\nEOF\npodman build -t quay.io/me/rhel-web:9.4 .\npodman push quay.io/me/rhel-web:9.4\n\n# On an image-mode host\nsudo bootc switch quay.io/me/rhel-web:9.4\nsudo bootc upgrade`,
          source: RN("9.4") },
        { title: "Full KVM support on 64-bit ARM and external snapshots", area: "Virtualization", status: "GA",
          why: "ARM servers become first-class hypervisors, and disk-only snapshots are fully supported.",
          shell: `sudo dnf install qemu-kvm libvirt virt-install\nsudo systemctl enable --now virtqemud.socket\nvirsh snapshot-create-as myvm before-patch --disk-only`,
          source: RN("9.4") },
        { title: "Passwordless login with FIDO2 passkeys (SSSD/IdM)", area: "Identity", status: "GA",
          why: "Users sign in with a hardware security key instead of a password, which resists phishing.",
          shell: `# On IdM\nipa user-mod alice --user-auth-type=passkey\nipa user-add-passkey alice --register`,
          source: RN("9.4") },
        { title: "Podman uses SQLite by default; HereDoc in Containerfiles", area: "Containers", status: "GA",
          why: "SQLite replaces BoltDB as Podman's database, which makes it more robust. Multi-line RUN steps are easier to write.",
          shell: `podman info --format '{{.Host.DatabaseBackend}}'`,
          source: RN("9.4") },
        { title: "podman farm build", area: "Containers", status: "Tech Preview",
          why: "Builds a multi-architecture image across a set of native machines, without slow emulation.",
          shell: `podman farm create myfarm x86-box arm-box\npodman farm build --farm myfarm -t quay.io/me/app:latest .`,
          source: RN("9.4") },
        { title: "Python 3.12, Ruby 3.3, PHP 8.2, PostgreSQL 16, MariaDB 10.11", area: "Developers", status: "GA",
          why: "A big refresh of Application Streams for long-lived applications.",
          shell: `sudo dnf install python3.12\nsudo dnf module enable postgresql:16 -y && sudo dnf install postgresql-server`,
          source: RN("9.4") },
      ],
    },
    {
      version: "9.5", date: "2024-11-12", meta: [["Kernel", "5.14.0-503"]],
      theme: "Operations polish: a sudo role, a web file browser and a supported upgrade from RHEL 8.10.",
      features: [
        { title: "In-place upgrade from RHEL 8.10 to 9.5", area: "Lifecycle", status: "GA",
          why: "Fleets on the final RHEL 8 release can move to RHEL 9 without rebuilding.",
          shell: `# On RHEL 8.10\nsudo dnf install leapp-upgrade\nsudo leapp preupgrade --target 9.5\n# review /var/log/leapp/leapp-report.txt, then:\nsudo leapp upgrade --target 9.5 && sudo reboot`,
          source: RN("9.5") },
        { title: "New sudo system role", area: "Automation", status: "GA",
          why: "Manages sudoers rules from a playbook, with consistent and auditable privilege escalation across the fleet.",
          shell: `sudo dnf install rhel-system-roles\nless /usr/share/doc/rhel-system-roles/sudo/README.md`,
          ansible: `- hosts: all\n  become: true\n  roles:\n    - rhel-system-roles.sudo\n  # define your sudoers rules per the role README`,
          source: RN("9.5") },
        { title: "File browser in the web console (cockpit-files)", area: "Web console", status: "GA",
          why: "Browse, upload and edit files in the browser, which is handy for quick fixes without an SSH client.",
          shell: `sudo dnf install cockpit cockpit-files\nsudo systemctl enable --now cockpit.socket`,
          ansible: `- hosts: all\n  become: true\n  vars:\n    cockpit_packages: [cockpit-files]\n    cockpit_manage_firewall: true\n  roles:\n    - rhel-system-roles.cockpit`,
          source: RN("9.5") },
        { title: "Crypto policies now cover Java; OpenSSL 3.2", area: "Security", status: "GA",
          why: "One system-wide policy now governs Java's algorithms as well, so there are fewer gaps in compliance.",
          shell: `update-crypto-policies --show`,
          source: RN("9.5") },
        { title: "Node.js 22, GCC Toolset 14, LLVM 18, Rust 1.79, Go 1.22", area: "Developers", status: "GA",
          why: "The regular toolchain refresh keeps compilers current.",
          shell: `sudo dnf install gcc-toolset-14\nsudo dnf module enable nodejs:22 -y && sudo dnf install nodejs`,
          source: RN("9.5") },
      ],
    },
    {
      version: "9.6", date: "2025-05-20", meta: [["Kernel", "5.14.0-570"], ["Shipped with", "RHEL 10.0, same day"]],
      theme: "An AI assistant in the terminal, mature image mode and Podman 5.4.",
      features: [
        { title: "Command-line assistant (RHEL Lightspeed)", area: "AI", status: "GA",
          why: "Ask questions in plain English from your shell and get RHEL-specific answers, which saves a trip to the docs.",
          shell: `sudo dnf install command-line-assistant\nc "how do I open port 8443 in firewalld?"`,
          source: RN("9.6") },
        { title: "Image mode: advanced partitioning in bootc-image-builder", area: "Image mode", status: "GA",
          why: "Turns a bootc container image into a disk image with a real-world partition layout.",
          shell: `sudo podman run --rm -it --privileged \\\n  -v ./output:/output \\\n  -v /var/lib/containers/storage:/var/lib/containers/storage \\\n  registry.redhat.io/rhel9/bootc-image-builder:latest \\\n  --type qcow2 quay.io/me/rhel-web:latest`,
          source: RN("9.6") },
        { title: "Podman 5.4 with zstd:chunked images", area: "Containers", status: "GA",
          why: "Pulls fetch only the changed parts of layers, so updates are much faster.",
          shell: `podman push --compression-format zstd:chunked quay.io/me/app:latest`,
          source: RN("9.6") },
        { title: "New aide and sudo roles; the systemd role manages user units", area: "Automation", status: "GA",
          why: "File-integrity monitoring and per-user services can now be automated with supported roles.",
          shell: `ls -d /usr/share/ansible/roles/rhel-system-roles.{aide,sudo,systemd}`,
          source: RN("9.6") },
        { title: "eBPF aligned with kernel 6.12; LLVM 19, Rust 1.84, Go 1.23", area: "Observability", status: "GA",
          why: "The newer eBPF features behind modern tracing and observability tools work on the 5.14 kernel.",
          shell: `sudo dnf install bpftrace\nsudo bpftrace -e 'tracepoint:syscalls:sys_enter_openat { @[comm] = count(); }'`,
          source: RN("9.6") },
      ],
    },
    {
      version: "9.7", date: "2025-11-11", meta: [["Kernel", "5.14.0-611"]],
      theme: "Getting ready for post-quantum cryptography: ML-KEM and ML-DSA reach RHEL 9.",
      features: [
        { title: "Post-quantum crypto-policies subpolicy", area: "Security", status: "GA",
          why: "Turns on hybrid ML-KEM key exchange and ML-DSA signatures system-wide, protecting against \"harvest now, decrypt later\" attacks.",
          shell: `sudo update-crypto-policies --set DEFAULT:PQ\nupdate-crypto-policies --show`,
          ansible: `- hosts: all\n  become: true\n  vars:\n    crypto_policies_policy: "DEFAULT:PQ"\n    crypto_policies_reboot_ok: true\n  roles:\n    - rhel-system-roles.crypto_policies`,
          source: RN("9.7") },
        { title: "OpenSSL 3.5 with ML-KEM, ML-DSA and SLH-DSA", area: "Security", status: "GA",
          why: "Post-quantum algorithms are available to every application that links OpenSSL.",
          shell: `openssl list -kem-algorithms | grep -i ml-kem\nopenssl genpkey -algorithm ML-DSA-65 -out mldsa.key`,
          source: RN("9.7") },
        { title: "Web console moves to PatternFly 6", area: "Web console", status: "GA",
          why: "The web console gets a refreshed, consistent look that matches other Red Hat tools.",
          note: "Updates automatically with the cockpit packages.",
          source: RN("9.7") },
        { title: ".NET 10 LTS, Node.js 24, GCC Toolset 15, LLVM 20, Rust 1.88", area: "Developers", status: "GA",
          why: "A big toolchain refresh, including a new .NET LTS release.",
          shell: `sudo dnf install dotnet-sdk-10.0 gcc-toolset-15`,
          source: RN("9.7") },
        { title: "Image builder makes WSL2 images", area: "Image builder", status: "GA",
          why: "Run real RHEL on Windows developer laptops, built from the same blueprints as your servers.",
          note: "Pick the WSL output type in image builder (composer-cli compose types lists it).",
          source: RN("9.7") },
      ],
    },
    {
      version: "9.8", date: "2026-05-19", meta: [["Kernel", "5.14.0-687"]],
      theme: "Post-quantum cryptography across the stack, attestation-based disk unlock and fleet upgrades.",
      features: [
        { title: "Post-quantum support in GnuTLS 3.8.10, p11-kit and OpenSSH 9.9", area: "Security", status: "GA",
          why: "Post-quantum cryptography now reaches TLS clients built on GnuTLS and SSH key exchange, not only OpenSSL.",
          shell: `ssh -Q kex | grep -i mlkem\nssh -V`,
          source: RN("9.8") },
        { title: "clevis-pin-trustee: unlock LUKS through remote attestation", area: "Confidential computing", status: "GA",
          why: "An encrypted disk only unlocks when a Trustee key broker confirms the machine is trustworthy, which is key for confidential VMs.",
          note: "Bind with the new 'trustee' Clevis pin; see the 9.8 release notes for the Trustee KBS setup.",
          source: RN("9.8") },
        { title: "fapolicyd 1.4.3 with rule filtering", area: "Security", status: "GA",
          why: "Application allowlisting is easier to tune, so locked-down hosts are less work to maintain.",
          shell: `sudo dnf install fapolicyd\nsudo systemctl enable --now fapolicyd\nsudo fapolicyd-cli --list`,
          ansible: `- hosts: hardened\n  become: true\n  tasks:\n    - ansible.builtin.dnf: { name: fapolicyd, state: present }\n    - ansible.builtin.systemd: { name: fapolicyd, state: started, enabled: true }`,
          source: RN("9.8") },
        { title: "Automated in-place upgrades from 8.10 to 9.8", area: "Lifecycle", status: "GA",
          why: "Supported Ansible roles for analysis, remediation and upgrade turn the move from RHEL 8 into a repeatable pipeline.",
          shell: `# On RHEL 8.10\nsudo leapp preupgrade --target 9.8\nsudo leapp upgrade --target 9.8`,
          source: RN("9.8") },
        { title: "Kernel: LUKS-aware kdump, debuginfod, AMD IBS filtering", area: "Diagnostics", status: "GA",
          why: "Crash dumps work on encrypted systems, and debug symbols are fetched on demand.",
          shell: `sudo kdumpctl status`,
          source: RN("9.8") },
      ],
    },
    {
      version: "9.9", date: "2026-11-10", meta: [["Kernel", "5.14.0-741"], ["Shipped with", "RHEL 10.3, same day"]],
      theme: "The latest RHEL 9 release: a single image builder, image mode onboarding and stronger runtime security.",
      features: [
        { title: "Standalone image-builder CLI", area: "Image builder", status: "GA",
          why: "One tool builds both package-based and bootc images, and bootc-image-builder now uses it internally.",
          shell: `sudo dnf install image-builder\nimage-builder list | grep rhel-9\nsudo image-builder build qcow2 --distro rhel-9.9`,
          source: RN("9.9") },
        { title: "Image mode: first-boot registration and your own base image", area: "Image mode", status: "GA",
          why: "Image-mode hosts register themselves on first boot, and you can start from your own hardened base image.",
          shell: `sudo bootc status`,
          source: RN("9.9") },
        { title: "fapolicyd 2.0 and a preconfigured AIDE timer", area: "Security", status: "GA",
          why: "Faster, multi-threaded allowlisting, and file-integrity checks that are scheduled out of the box.",
          shell: `systemctl list-timers aide-check.timer\nsudo systemctl enable --now aide-check.timer`,
          source: RN("9.9") },
        { title: "Keylime with AMD SEV-SNP evidence", area: "Confidential computing", status: "GA",
          why: "Attestation extends to confidential VMs on AMD hardware.",
          note: "Requires SEV-SNP capable hosts and a Keylime 7.14+ verifier.",
          source: RN("9.9") },
        { title: "linux-mcp-server: an MCP server for LLM troubleshooting", area: "AI", status: "Tech Preview",
          why: "Lets AI assistants inspect a RHEL system through the Model Context Protocol (Developer Preview).",
          note: "Developer Preview. Not supported for production use.",
          source: RN("9.9") },
        { title: "gcc-toolset-16 and PHP 8.4", area: "Developers", status: "GA",
          why: "The newest compiler toolset on the final stretch of RHEL 9 minor releases. PHP 8.4 is a Technology Preview.",
          shell: `sudo dnf install gcc-toolset-16\nscl enable gcc-toolset-16 -- gcc --version`,
          source: RN("9.9") },
      ],
    },
  ],

  rhel10: [
    {
      version: "10.0", date: "2025-05-20", meta: [["Kernel", "6.12.0-55"], ["Codename", "Coughlan"], ["Upstream", "CentOS Stream 10 (Fedora 40)"], ["x86 baseline", "x86-64-v3"]],
      theme: "A new major release: Wayland only, RDP instead of VNC, a first look at post-quantum cryptography and an AI assistant included.",
      features: [
        { title: "Post-quantum algorithms across the crypto stack", area: "Security", status: "Tech Preview",
          why: "OpenSSL, GnuTLS, NSS and OpenSSH gain ML-KEM and ML-DSA, so you can test quantum-safe crypto before it becomes mandatory.",
          shell: `# crypto-policies-scripts is no longer installed by default in RHEL 10\nsudo dnf install crypto-policies-scripts\nsudo update-crypto-policies --set DEFAULT:TEST-PQ`,
          note: "Technology Preview in 10.0. It becomes the default in 10.1.",
          source: RN10("10.0") },
        { title: "RDP replaces VNC; the X.Org server is removed", area: "Desktop", status: "GA",
          why: "Remote desktops are encrypted and integrated with GNOME, and the graphics stack is Wayland only. X11 applications still run through Xwayland.",
          shell: `sudo grdctl --system rdp enable\nsudo grdctl --system rdp set-credentials rdpuser 'S3cret!'\nsudo systemctl enable --now gnome-remote-desktop.service\nsudo firewall-cmd --permanent --add-service=rdp && sudo firewall-cmd --reload`,
          note: "System RDP also needs a TLS certificate: grdctl --system rdp set-tls-cert / set-tls-key.",
          source: RN10("10.0") },
        { title: "Sequoia PGP (sq / sqv) alongside GnuPG", area: "Security", status: "GA",
          why: "A modern, memory-safe OpenPGP implementation written in Rust that later verifies RPM signatures.",
          shell: `sudo dnf install sequoia-sq sequoia-sqv\nsq --help`,
          source: RN10("10.0") },
        { title: "Command-line assistant (RHEL Lightspeed)", area: "AI",
          why: "Ask RHEL questions in plain language from the shell. It's an optional tool included in RHEL 10.",
          shell: `sudo dnf install command-line-assistant\nc "why is my httpd failing to start?"`,
          source: RN10("10.0") },
        { title: "x86-64-v3 baseline and a modern toolchain", area: "Platform", status: "GA",
          why: "The OS is compiled for AVX2-era CPUs, which makes it faster, but very old x86 hardware can't run RHEL 10. Ships with GCC 14, glibc 2.39, Python 3.12, Node.js 22 and PostgreSQL 16.",
          shell: `# Check whether a CPU meets the baseline (run on the candidate host)\n/lib64/ld-linux-x86-64.so.2 --help | grep 'x86-64-v3'`,
          source: RN10("10.0") },
        { title: "Valkey replaces Redis", area: "Developers", status: "GA",
          why: "Valkey is the fully open source in-memory data store that replaces Redis after its licence change.",
          shell: `sudo dnf install valkey\nsudo systemctl enable --now valkey`,
          ansible: `- hosts: cache\n  become: true\n  tasks:\n    - ansible.builtin.dnf: { name: valkey, state: present }\n    - ansible.builtin.systemd: { name: valkey, state: started, enabled: true }`,
          source: RN10("10.0") },
      ],
    },
    {
      version: "10.1", date: "2025-11-11", meta: [["Kernel", "6.12.0-124"]],
      theme: "Post-quantum by default, quantum-safe package signing and easier upgrades.",
      features: [
        { title: "Post-quantum cryptography in every crypto policy", area: "Security", status: "GA",
          why: "Hybrid ML-KEM key exchange is on by default, so TLS connections resist \"harvest now, decrypt later\" attacks with no configuration.",
          shell: `update-crypto-policies --show\nopenssl list -kem-algorithms | grep -i ml-kem`,
          source: RN10("10.1") },
        { title: "RPM v6 signatures, with several signatures per package", area: "Security", status: "GA",
          why: "Packages can carry a classic signature and a post-quantum signature at the same time, which prepares the supply chain for quantum computers.",
          shell: `rpmkeys --checksig ./package.rpm`,
          source: RN10("10.1") },
        { title: "Leapp LiveMode for 9.7 → 10.1", area: "Lifecycle", status: "Tech Preview",
          why: "The upgrade runs from a live environment through the normal boot process, which makes it easier to test and troubleshoot.",
          shell: `# On RHEL 9.7\nsudo leapp preupgrade --target 10.1\nsudo leapp upgrade --target 10.1`,
          note: "LiveMode is a Technology Preview; see the upgrade guide to enable it.",
          source: RN10("10.1") },
        { title: "New image builder CLI and WSL2 images", area: "Image builder", status: "GA",
          why: "Build RHEL images from the terminal, including WSL images for Windows developers. The new CLI is a Technology Preview.",
          shell: `sudo dnf install image-builder\nimage-builder list | grep rhel-10`,
          source: RN10("10.1") },
        { title: ".NET 10 LTS, Node.js 24, GCC Toolset 15, Rust 1.88, Go 1.24", area: "Developers", status: "GA",
          why: "The toolchain stays current with the matching RHEL 9.7 release.",
          shell: `sudo dnf install dotnet-sdk-10.0 gcc-toolset-15`,
          source: RN10("10.1") },
      ],
    },
    {
      version: "10.2", date: "2026-05-19", meta: [["Kernel", "6.12.0-211"]],
      theme: "Live kernel patching arrives, along with attestation-gated encryption and automated 9 → 10 upgrades.",
      features: [
        { title: "Kernel live patching on RHEL 10", area: "Availability", status: "GA",
          why: "Apply critical kernel fixes without a reboot, which keeps long-running workloads up.",
          shell: `sudo dnf install kpatch kpatch-dnf\nsudo dnf kpatch auto\nsudo kpatch list`,
          ansible: `- hosts: all\n  become: true\n  tasks:\n    - ansible.builtin.dnf:\n        name: [kpatch, kpatch-dnf]\n        state: present\n    - ansible.builtin.command: dnf kpatch auto`,
          source: RN10("10.2") },
        { title: "clevis-pin-trustee and push-mode Keylime", area: "Confidential computing", status: "GA",
          why: "Disks unlock only after remote attestation succeeds, and agents push evidence instead of being polled, which suits zero-trust networks.",
          note: "Requires a Trustee Key Broker Service (KBS). See the 10.2 release notes.",
          source: RN10("10.2") },
        { title: "Automated in-place upgrade 9.8 → 10.2", area: "Lifecycle", status: "GA",
          why: "Supported analysis, remediation and upgrade roles make large RHEL 9 fleets easy to move, and NIC names are preserved.",
          shell: `# ifcfg files block the upgrade: convert them to keyfiles first\nsudo nmcli connection migrate\nsudo leapp preupgrade --target 10.2\nsudo leapp upgrade --target 10.2`,
          source: RN10("10.2") },
        { title: "Firefox and Thunderbird ship as Flatpaks", area: "Desktop", status: "GA",
          why: "Browser security fixes arrive quickly and independently of OS updates.",
          shell: `flatpak list --app\nsudo flatpak update`,
          source: RN10("10.2") },
        { title: "Post-quantum OpenSSH in FIPS mode; PostgreSQL 18, PHP 8.4", area: "Security", status: "GA",
          why: "Hybrid ML-KEM SSH works on FIPS systems, alongside new database and web stacks.",
          shell: `ssh -Q kex | grep -i mlkem`,
          source: RN10("10.2") },
      ],
    },
    {
      version: "10.3", date: "2026-11-10", meta: [["Kernel", "6.12.0-264"], ["Shipped with", "RHEL 9.9, same day"], ["Note", "From the launch announcement"]],
      theme: "Sealed images, an AI troubleshooting server and CNSA 2.0 post-quantum cryptography.",
      features: [
        { title: "Sealed images for image mode", area: "Image mode", status: "GA",
          why: "The chain of trust runs from firmware to the read-only root filesystem, signed with your own Secure Boot keys, and the kernel refuses tampered OS content.",
          shell: `sudo bootc status`,
          note: "Summarised from Red Hat's RHEL 10.3 announcement. Check the 10.3 release notes for setup.",
          source: RH103 },
        { title: "MCP server for RHEL", area: "AI", status: "GA",
          why: "AI assistants can diagnose systems through the Model Context Protocol, using historical PCP data, even in air-gapped sites.",
          note: "Red Hat's announcement lists it as generally available; RHEL 9.9's notes still call linux-mcp-server a Developer Preview.",
          source: RH103 },
        { title: "Post-quantum cryptography aligned with CNSA 2.0", area: "Security", status: "GA",
          why: "Helps regulated organisations meet the NSA CNSA 2.0 timelines for quantum-safe cryptography.",
          shell: `update-crypto-policies --show`,
          source: RH103 },
        { title: "AI-ready observability (grafana-pcp)", area: "Observability", status: "GA",
          why: "One set of dashboards for GPU, CPU and network telemetry on AI and ML hosts.",
          shell: `sudo dnf install pcp grafana-pcp\nsudo systemctl enable --now pmcd pmlogger grafana-server`,
          source: RH103 },
        { title: "Validated upgrade path 9.9 → 10.3", area: "Lifecycle", status: "GA",
          why: "Moves you from the final RHEL 9 minor release straight to the newest RHEL 10.",
          shell: `sudo leapp preupgrade --target 10.3\nsudo leapp upgrade --target 10.3`,
          source: RH103 },
      ],
    },
  ],

  ocpv: [
    {
      version: "4.13", date: "2023-05-17", meta: [["Node OS", "RHCOS on RHEL 9.2"], ["Upstream", "KubeVirt"]],
      theme: "OpenShift Virtualization moves onto RHEL 9.",
      features: [
        { title: "Based on RHEL 9, with the new pc-q35-rhel9.2.0 machine type", area: "Platform",
          why: "Virtual machines get the RHEL 9 KVM stack. The new machine type is the default in common templates.",
          yaml: `spec:\n  template:\n    spec:\n      domain:\n        machine:\n          type: pc-q35-rhel9.2.0`,
          source: VN("4.13").replace("release_notes/", "") },
        { title: "VMs meet the Kubernetes 'restricted' pod security standard", area: "Security",
          why: "virt-launcher pods run with fewer privileges, which shrinks the attack surface of each VM.",
          note: "Applies automatically.", source: VN("4.13").replace("release_notes/", "") },
        { title: "Jumbo frames on the OVN-Kubernetes pod network", area: "Networking",
          why: "Higher throughput for VMs that move a lot of data on the default network.",
          note: "Set a larger cluster MTU for OVN-Kubernetes; VMs inherit it.", source: VN("4.13").replace("release_notes/", "") },
        { title: "Export VM manifests and view logs from LokiStack", area: "Operations",
          why: "Move VMs between clusters and troubleshoot them from the console.",
          shell: `virtctl vmexport download myexport --vm=rhel9 --manifest --output=rhel9.yaml`,
          source: VN("4.13").replace("release_notes/", "") },
      ],
    },
    {
      version: "4.14", date: "2023-10-31",
      theme: "Clusters inside clusters, GPUs and backups.",
      features: [
        { title: "Hosted control planes on OpenShift Virtualization", area: "Platform",
          why: "Run many lightweight OpenShift clusters as VMs on one management cluster, which gives dense multi-tenancy.",
          shell: `hcp create cluster kubevirt \\\n  --name tenant-a --node-pool-replicas 2 \\\n  --memory 8Gi --cores 2 --pull-secret pull-secret.json`,
          source: VN("4.14") },
        { title: "NVIDIA GPU Operator support", area: "Accelerators",
          why: "GPU-hungry AI and VDI workloads can run in VMs managed like any other workload.",
          note: "Install the NVIDIA GPU Operator and configure it for vGPU or passthrough.", source: VN("4.14") },
        { title: "Dynamic SSH key injection for RHEL 9 guests", area: "Usability",
          why: "Rotate SSH keys at runtime through the guest agent, with no rebuild or reboot.",
          yaml: `spec:\n  template:\n    spec:\n      accessCredentials:\n        - sshPublicKey:\n            source:\n              secret:\n                secretName: my-pub-key\n            propagationMethod:\n              qemuGuestAgent:\n                users: [cloud-user]`,
          shell: `virtctl ssh -i ~/.ssh/id_ed25519 cloud-user@vm/rhel9 -n demo`,
          source: VN("4.14") },
        { title: "OADP backup and restore; vTPM state on a PVC", area: "Data protection",
          why: "Back up VMs with the same tools as containers, and vTPM data survives restarts.",
          note: "Install the OADP Operator and enable the kubevirt plugin in the DataProtectionApplication.", source: VN("4.14") },
      ],
    },
    {
      version: "4.15", date: "2024-02-27",
      theme: "Network agility and memory efficiency.",
      features: [
        { title: "Hot plug secondary network interfaces", area: "Networking",
          why: "Add a NIC to a running VM without a maintenance window.",
          yaml: `# add to the VM spec, then live migrate\nspec:\n  template:\n    spec:\n      domain:\n        devices:\n          interfaces:\n            - name: storage-net\n              bridge: {}\n      networks:\n        - name: storage-net\n          multus:\n            networkName: storage-nad`,
          shell: `virtctl migrate rhel9`,
          source: VN("4.15") },
        { title: "Kernel samepage merging (KSM) activation", area: "Density",
          why: "Merges identical memory pages across VMs so more of them fit on each node.",
          yaml: `apiVersion: hco.kubevirt.io/v1beta1\nkind: HyperConverged\nmetadata:\n  name: kubevirt-hyperconverged\n  namespace: openshift-cnv\nspec:\n  ksmConfiguration:\n    nodeLabelSelector: {}`,
          source: VN("4.15") },
        { title: "Instance types and preferences (v1beta1)", area: "Usability",
          why: "Cloud-style sizes like u1.medium replace hand-tuned CPU and memory blocks.",
          shell: `virtctl create vm --name rhel9 \\\n  --instancetype u1.medium --preference rhel.9 \\\n  --volume-import type:ds,src:openshift-virtualization-os-images/rhel9 | oc apply -f -`,
          source: VN("4.15") },
        { title: "OVN-Kubernetes localnet and multi-network policy", area: "Networking",
          why: "Connect VMs straight to physical networks while keeping them isolated with policies.",
          note: "Create a NetworkAttachmentDefinition with topology localnet and enable useMultiNetworkPolicy.", source: VN("4.15") },
      ],
    },
    {
      version: "4.16", date: "2024-06-27",
      theme: "Scale VMs live: CPU hot plug and resource governance.",
      features: [
        { title: "vCPU hot plug", area: "Scalability",
          why: "Add CPU sockets to a running VM to handle a traffic spike without a restart.",
          shell: `oc patch vm rhel9 --type merge -p \\\n  '{"spec":{"template":{"spec":{"domain":{"cpu":{"sockets":4}}}}}}'`,
          source: VN("4.16") },
        { title: "Downward metrics and automatic resource limits", area: "Observability",
          why: "Guests can read host-level metrics, and namespaces with quotas get sensible VM limits.",
          yaml: `apiVersion: hco.kubevirt.io/v1beta1\nkind: HyperConverged\nmetadata:\n  name: kubevirt-hyperconverged\n  namespace: openshift-cnv\nspec:\n  featureGates:\n    downwardMetrics: true`,
          source: VN("4.16") },
        { title: "Windows 10 VMs boot with UEFI and TPM", area: "Windows",
          why: "Brings Windows guests up to modern security requirements by default.",
          note: "Uses the updated Windows templates and preferences.", source: VN("4.16") },
        { title: "Headless services give VMs a stable DNS name", area: "Networking",
          why: "Address VMs by FQDN instead of shifting IP addresses.",
          yaml: `apiVersion: v1\nkind: Service\nmetadata:\n  name: vms\nspec:\n  clusterIP: None\n  selector:\n    expose: me\n---\n# in the VM template spec\nsubdomain: vms`,
          source: VN("4.16") },
      ],
    },
    {
      version: "4.17", date: "2024-10-01",
      theme: "Smoother maintenance: cluster-wide live migration policies.",
      features: [
        { title: "Cluster-wide eviction strategy and post-copy migration", area: "Availability",
          why: "Node drains live-migrate VMs automatically, and post-copy finishes migrations that would otherwise never converge.",
          yaml: `apiVersion: hco.kubevirt.io/v1beta1\nkind: HyperConverged\nmetadata:\n  name: kubevirt-hyperconverged\n  namespace: openshift-cnv\nspec:\n  evictionStrategy: LiveMigrate\n  liveMigrationConfig:\n    allowPostCopy: true`,
          source: VN("4.17") },
        { title: "Application-Aware Quota (AAQ)", area: "Governance",
          why: "Quotas count what a VM actually needs instead of virt-launcher pod overhead, so tenants aren't over-charged.",
          yaml: `spec:\n  enableApplicationAwareQuota: true`,
          source: VN("4.17") },
        { title: "USB device passthrough", area: "Hardware",
          why: "License dongles and special peripherals can be attached to VMs.",
          note: "Permit the device in the HyperConverged CR, then reference it in the VM spec.", source: VN("4.17") },
        { title: "Windows Server 2025 certified (4.17.1+)", area: "Windows",
          why: "The newest Windows Server is a supported guest.", note: "Use the Windows Server 2025 template.", source: VN("4.17") },
      ],
    },
    {
      version: "4.18", date: "2025-02-25",
      theme: "Right-size live and give tenants their own networks.",
      features: [
        { title: "Change the instance type of a running VM", area: "Scalability",
          why: "Move from u1.medium to u1.large without recreating the VM.",
          shell: `oc patch vm rhel9 --type merge -p '{"spec":{"instancetype":{"name":"u1.large"}}}'`,
          source: VN("4.18") },
        { title: "Primary user-defined networks (UDN)", area: "Networking",
          why: "Each tenant namespace gets its own isolated Layer 2 network with persistent IPs, which survive live migration.",
          yaml: `apiVersion: k8s.ovn.org/v1\nkind: UserDefinedNetwork\nmetadata:\n  name: tenant-net\n  namespace: tenant-a\nspec:\n  topology: Layer2\n  layer2:\n    role: Primary\n    subnets: ["10.100.0.0/16"]\n    ipam:\n      lifecycle: Persistent`,
          source: VN("4.18") },
        { title: "Snapshot, restore and export of vTPM state", area: "Data protection",
          why: "VMs that use BitLocker or measured boot can be backed up safely.",
          shell: `virtctl vmexport download exp --vm=win11 --output=win11.img`, source: VN("4.18") },
        { title: "Tech previews on OCI, GCP and IBM Z", area: "Platform",
          why: "OpenShift Virtualization begins to reach beyond bare metal and AWS.", note: "Technology Preview.", source: VN("4.18") },
      ],
    },
    {
      version: "4.19", date: "2025-06-17",
      theme: "Guardrails and RHEL 10 guests.",
      features: [
        { title: "VM delete protection", area: "Safety",
          why: "Protects critical VMs from an accidental oc delete.",
          shell: `oc label vm prod-db kubevirt.io/vm-delete-protection=True`,
          note: "Check the 4.19 docs for the exact label value in your version.", source: VN("4.19") },
        { title: "RHEL 10 certified as a guest OS", area: "Guests",
          why: "RHEL 10 VMs are supported from day one.", note: "Use the RHEL 10 templates and preferences.", source: VN("4.19") },
        { title: "Multiple IOThreads and bulk machine-type updates", area: "Performance",
          why: "Better storage throughput, and easier fleet-wide machine-type upgrades.",
          yaml: `spec:\n  template:\n    spec:\n      domain:\n        ioThreadsPolicy: supplementalPool\n        ioThreads:\n          supplementalPoolThreadCount: 4`,
          source: VN("4.19") },
        { title: "LLDP and localnet secondary UDNs", area: "Networking",
          why: "See which switch port each node is plugged into and simplify physical networking.",
          note: "LLDP is enabled per interface in the NodeNetworkConfigurationPolicy.", source: VN("4.19") },
      ],
    },
    {
      version: "4.20", date: "2025-10-21",
      theme: "New platforms and smarter VM placement.",
      features: [
        { title: "Oracle Cloud and ARM64 bare metal (GA)", area: "Platform",
          why: "Run VMs on OCI and on energy-efficient ARM servers with full support.", note: "Install on the supported platform as usual.", source: VN("4.20") },
        { title: "Load-aware descheduling (KubeVirtRelieveAndMigrate)", area: "Placement",
          why: "Hot nodes are relieved automatically by live-migrating VMs off them.",
          yaml: `apiVersion: operator.openshift.io/v1\nkind: KubeDescheduler\nmetadata:\n  name: cluster\n  namespace: openshift-kube-descheduler-operator\nspec:\n  mode: Automatic\n  deschedulingIntervalSeconds: 60\n  profiles:\n    - KubeVirtRelieveAndMigrate`,
          source: VN("4.20") },
        { title: "vNUMA and choosing the live-migration target", area: "Performance",
          why: "Large VMs see the host's NUMA layout, and admins decide where migrations land.",
          shell: `virtctl migrate rhel9 --help`, source: VN("4.20") },
        { title: "NIC hot plug without a manual migration; link state", area: "Networking",
          why: "Add a NIC or take a link down from the VM spec, and the change applies automatically.",
          yaml: `interfaces:\n  - name: storage-net\n    bridge: {}\n    state: down`,
          source: VN("4.20") },
      ],
    },
    {
      version: "4.21", date: "2026-02-03",
      theme: "Migration-friendly: move storage and keep your network identity.",
      features: [
        { title: "Native storage class migration for VM disks", area: "Storage",
          why: "Move VM disks to a new storage backend without the Migration Toolkit for Containers.",
          note: "Start it from the console's Migrate storage action.", source: VN("4.21") },
        { title: "Keep IP and MAC addresses on import; custom MAC pools", area: "Migration",
          why: "VMs imported from other hypervisors keep their network identity, so firewalls and licences don't break.",
          note: "Set during Migration Toolkit for Virtualization (MTV) imports.", source: VN("4.21") },
        { title: "IBM Secure Execution and IBM Cloud bare metal (GA)", area: "Platform",
          why: "Confidential VMs on IBM Z and another place to run your clusters.", note: "Platform-specific.", source: VN("4.21") },
        { title: "VNC sessions that persist and a self-validation checkup", area: "Operations",
          why: "Console sessions survive reconnects, and a built-in checkup validates cluster health for VMs.",
          shell: `virtctl vnc rhel9 --preserve-session`, source: VN("4.21") },
      ],
    },
    {
      version: "4.22", date: "2026-06-09",
      theme: "Longer support and fewer restarts.",
      features: [
        { title: "Extended Upgrade Support: a 36-month life cycle", area: "Lifecycle",
          why: "Fewer forced upgrades for enterprises with slow change windows.", note: "A subscription add-on.", source: VN("4.22") },
        { title: "Insert and eject CD-ROMs on a running VM", area: "Usability",
          why: "Mount an ISO for driver installs without a reboot.", note: "Available in the VM's Configuration → Storage tab.", source: VN("4.22") },
        { title: "IPv6 single-stack and IBM Spyre passthrough (GA)", area: "Networking",
          why: "Supports IPv6-only data centres and accelerator workloads.", note: "Install-time network choice.", source: VN("4.22") },
        { title: "Automatic PVC cleanup after storage migration", area: "Storage",
          why: "No orphaned source volumes eating capacity after a migration.", note: "On by default.", source: VN("4.22") },
      ],
    },
    {
      version: "5.0", date: "2026-11-03", meta: [["Milestone", "Jump to 5.x versioning"]],
      theme: "A new major version: autopilot tuning, a v1 API and templates as code.",
      features: [
        { title: "virt-platform-autopilot replaces wasp-agent", area: "Density",
          why: "Memory overcommit and platform tuning become automated and supported, with no manual agent to deploy.",
          note: "wasp-agent is removed. Review your overcommit settings before upgrading.", source: VN("5.0", "5.0") },
        { title: "HyperConverged v1 API by default; dual-stream support", area: "API",
          why: "A stable v1 API, plus a choice of update streams for different risk appetites.",
          yaml: `apiVersion: hco.kubevirt.io/v1\nkind: HyperConverged\nmetadata:\n  name: kubevirt-hyperconverged\n  namespace: openshift-cnv`,
          source: VN("5.0", "5.0") },
        { title: "VirtualMachineTemplate CRDs and KubeVirt Redfish (GA)", area: "Management",
          why: "Templates become first-class Kubernetes objects, and Redfish lets bare-metal tooling manage VMs.",
          note: "See the 5.0 docs for the VirtualMachineTemplate schema.", source: VN("5.0", "5.0") },
        { title: "Load-aware rebalancing on by default; network hot swap", area: "Efficiency",
          why: "Clusters keep themselves balanced, and running VMs can switch networks.", note: "Default behaviour.", source: VN("5.0", "5.0") },
        { title: "RHEL 7 and RHEL 8 machine types deprecated", area: "Lifecycle",
          why: "Now is the time to move VMs to pc-q35-rhel9.x machine types.",
          yaml: `spec:\n  template:\n    spec:\n      domain:\n        machine:\n          type: q35  # resolves to the newest RHEL 9 machine type`,
          source: VN("5.0", "5.0") },
      ],
    },
  ],

  quiz: [
    { q: "What is RHEL 9's codename?", answer: "Plow", wrong: ["Ootpa", "Maipo", "Santiago"], explain: "Ootpa was RHEL 8, Maipo RHEL 7 and Santiago RHEL 6.", source: WIKI },
    { q: "Which kernel series does RHEL 9 use for its whole life?", answer: "5.14", wrong: ["4.18", "6.12", "5.10"], explain: "RHEL 8 is on 4.18 and RHEL 10 on 6.12.", source: RN("9.0") },
    { q: "RHEL 9 was the first major release developed from…", answer: "CentOS Stream", wrong: ["Debian testing", "Rocky Linux", "openSUSE"], explain: "CentOS Stream 9 is the upstream that RHEL 9 is developed in.", source: RN("9.0") },
    { q: "How often does a new RHEL 9 minor release ship?", answer: "About every six months", wrong: ["Every month", "Once a year", "Every two years"], explain: "Every May and November, like clockwork.", source: DATES },
    { q: "Which display protocol is the default in RHEL 9?", answer: "Wayland", wrong: ["X11", "Mir", "VNC"], source: RN("9.0") },
    { q: "Which tool switches the system-wide cryptographic policy?", answer: "update-crypto-policies", wrong: ["openssl config", "authselect", "fips-switch"], source: RN("9.0") },
    { q: "Which Podman feature runs containers as systemd services from a simple unit file?", answer: "Quadlet", wrong: ["Compose", "Buildah", "Skopeo"], explain: "It arrived as a Technology Preview in RHEL 9.2.", source: RN("9.2") },
    { q: "What tool sits at the heart of \"image mode\" for RHEL?", answer: "bootc", wrong: ["rpm-ostree only", "kickstart", "virt-builder"], explain: "bootc boots and updates a host from a container image.", source: RN("9.4") },
    { q: "Which RHEL 9 release added the post-quantum crypto subpolicy?", answer: "9.7", wrong: ["9.0", "9.3", "9.5"], source: RN("9.7") },
    { q: "RHEL 9.6 shipped on the same day as which release?", answer: "RHEL 10.0", wrong: ["RHEL 8.10", "Fedora 42", "CentOS Stream 10"], source: DATES },
    { q: "Until when does RHEL 9 get maintenance support (before ELS)?", answer: "2032", wrong: ["2027", "2029", "2040"], explain: "Full support ends May 2027 and maintenance May 2032. ELS extends it further.", source: LIFE },
    { q: "What's the upstream open source project behind OpenShift Virtualization?", answer: "KubeVirt", wrong: ["OpenStack Nova", "oVirt", "Firecracker"], source: KV },
    { q: "Which hypervisor actually runs OpenShift Virtualization VMs?", answer: "KVM", wrong: ["Xen", "Hyper-V", "VirtualBox"], source: KV },
    { q: "From which OpenShift Virtualization version is the platform based on RHEL 9?", answer: "4.13", wrong: ["4.8", "4.11", "4.16"], source: VN413 },
    { q: "Which command-line tool manages VMs on OpenShift (console, ssh, migrate)?", answer: "virtctl", wrong: ["virsh", "kubeadm", "vmctl"], source: VIRTCTL },
    { q: "Which OpenShift Virtualization release first certified RHEL 10 as a guest?", answer: "4.19", wrong: ["4.14", "4.17", "5.0"], source: VN("4.19") },
    { q: "In late 2026 OpenShift Virtualization jumped to which version?", answer: "5.0", wrong: ["4.23", "10.0", "2026.1"], source: VN("5.0") },
    { q: "What does \"vCPU hot plug\" let you do?", answer: "Add CPUs to a running VM", wrong: ["Swap a physical CPU", "Pin a VM to one core", "Overclock the host"], source: VN("4.16") },
    { q: "What is RHEL 10's codename?", answer: "Coughlan", wrong: ["Plow", "Ootpa", "Maipo"], source: WIKI },
    { q: "Which kernel series does RHEL 10 use?", answer: "6.12", wrong: ["5.14", "6.1", "6.6"], source: RN10("10.0") },
    { q: "Which remote desktop protocol replaced VNC in RHEL 10?", answer: "RDP", wrong: ["SPICE", "X11 forwarding", "NX"], source: RN10("10.0") },
    { q: "What was removed from RHEL 10's graphics stack?", answer: "The X.Org server", wrong: ["Wayland", "GNOME", "Mesa"], explain: "X11 apps still run through Xwayland.", source: RN10("10.0") },
    { q: "Which x86-64 level does RHEL 10 require?", answer: "x86-64-v3", wrong: ["x86-64-v1", "x86-64-v2", "x86-64-v4"], explain: "RHEL 9 required v2.", source: RN10("10.0") },
    { q: "Which in-memory data store replaced Redis in RHEL 10?", answer: "Valkey", wrong: ["Memcached", "KeyDB", "Dragonfly"], source: RN10("10.0") },
    { q: "Can you upgrade in place directly from RHEL 8 to RHEL 10?", answer: "No: go 8 → 9 → 10", wrong: ["Yes, with leapp", "Yes, with dnf system-upgrade", "Only on ARM"], source: RN10("10.0") },
    { q: "In which RHEL 10 release did post-quantum crypto become the default?", answer: "10.1", wrong: ["10.0", "10.2", "10.3"], explain: "It was a Technology Preview in 10.0.", source: RN10("10.1") },
  ].concat(RHEL8.quiz),

  tidbits: [
    { emoji: "🌾", product: "rhel", title: "Plow", text: "RHEL 9's codename, following Ootpa (8), Maipo (7) and Santiago (6).", source: WIKI },
    { emoji: "🧬", product: "rhel", title: "Born in the open", text: "RHEL 9 was the first major release developed in CentOS Stream, which branched from Fedora 34.", source: RN("9.0") },
    { emoji: "🐧", product: "rhel", title: "One kernel, ten releases", text: "Every 9.x release uses kernel 5.14.0, from build -70 in 9.0 to -741 in 9.9. New features are backported.", source: RN("9.9") },
    { emoji: "📅", product: "rhel", title: "May & November", text: "A minor release every six months. 9.6 and 9.9 even shipped on the same days as RHEL 10.0 and 10.3.", source: DATES },
    { emoji: "⏳", product: "rhel", title: "A long tail", text: "Full support until May 2027, maintenance until May 2032, and an ELS add-on that goes further.", source: LIFE },
    { emoji: "🔐", product: "rhel", title: "Quantum-ready", text: "Post-quantum ML-KEM and ML-DSA reached RHEL 9 in 9.7 and spread to GnuTLS and OpenSSH in 9.8.", source: RN("9.8") },
    { emoji: "📦", product: "rhel", title: "OS as a container", text: "Image mode (bootc) went from a 9.4 tech preview to the way to build immutable, image-based hosts.", source: RN("9.4") },
    { emoji: "🐍", product: "rhel", title: "Python for the long haul", text: "Python 3.9 is the default Python version for the life of RHEL 9, completing the move to Python 3.", source: "https://www.redhat.com/en/blog/hot-presses-red-hat-enterprise-linux-9" },
    { emoji: "🔗", product: "rhel", title: "A compiler first", text: "RHEL 9 was the first RHEL release to enable link-time optimization by default for userspace, helping produce smaller executables.", source: "https://www.redhat.com/en/blog/hot-presses-red-hat-enterprise-linux-9" },
    { emoji: "🩹", product: "rhel", title: "Patching from a browser", text: "The RHEL 9 web console can manage kernel live patches, without using command-line tools.", source: "https://www.redhat.com/en/blog/hot-presses-red-hat-enterprise-linux-9" },
    { emoji: "↩️", product: "rhel", title: "Container rollback", text: "Podman can automatically roll back an updated container's configuration if the container fails to start.", source: "https://www.redhat.com/en/blog/hot-presses-red-hat-enterprise-linux-9" },
    { emoji: "🖥️", product: "ocpv", title: "VMs are pods", text: "In OpenShift Virtualization every VM runs inside a virt-launcher pod, so Kubernetes tooling just works.", source: KV },
    { emoji: "🚀", product: "ocpv", title: "4.x → 5.0", text: "OpenShift Virtualization's 5.0 release in November 2026 made the HyperConverged v1 API the default.", source: VN("5.0") },
    { emoji: "🌱", product: "ocpv", title: "A CNCF project", text: "KubeVirt, the upstream of OpenShift Virtualization, is a Cloud Native Computing Foundation incubating project, alongside other Kubernetes ecosystem projects.", source: "https://www.cncf.io/projects/kubevirt/" },
    { emoji: "🧰", product: "ocpv", title: "virtctl, the VM remote", text: "virtctl starts and stops VMs, opens serial and VNC consoles, uploads disk images and triggers live migrations.", source: VIRTCTL },
    { emoji: "🚚", product: "ocpv", title: "Moving without stopping", text: "Live migration moves a running VM to another node while its workload keeps running and accessible.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/compute/live_migration.md" },
    { emoji: "📦", product: "ocpv", title: "VM disks in a registry", text: "A containerDisk can distribute a VM disk through a container image registry. It is ephemeral, so it is not suitable for a root disk that must survive VM restarts.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/storage/disks_and_volumes.md#containerdisk" },
    { emoji: "☁️", product: "ocpv", title: "A disk for first boot", text: "Cloud-init startup data can be delivered to a VM on an ephemeral disk, including instructions to set up users and SSH keys. The guest needs cloud-init installed.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/user_workloads/startup_scripts.md#cloud-init" },
    { emoji: "🔄", product: "ocpv", title: "Shutdown isn't always final", text: "With the Always run strategy, a VM is restarted even after a shutdown from inside the guest. Other strategies allow it to stay stopped.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/compute/run_strategies.md" },
    { emoji: "📸", product: "ocpv", title: "Snapshots while running", text: "A running VM can be snapshotted. With the guest agent connected, its filesystems can be frozen during the snapshot and unfrozen afterwards.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/storage/snapshot_restore_api.md#snapshot-a-virtualmachine" },
    { emoji: "🩺", product: "ocpv", title: "Readiness checks for VMs", text: "VMs can use readiness probes like containers. If a probe fails, the VM is removed from the endpoints behind services until it recovers.", source: "https://github.com/kubevirt/user-guide/blob/main/docs/user_workloads/liveness_and_readiness_probes.md" },
    { emoji: "🖼️", product: "rhel10", title: "Goodbye, Xorg", text: "RHEL 10 removed the X.Org server and VNC. Remote desktops use RDP, and X11 apps run through Xwayland.", source: RN10("10.0") },
    { emoji: "⚙️", product: "rhel10", title: "x86-64-v3", text: "RHEL 10 is compiled for AVX2-era CPUs, up from the x86-64-v2 baseline in RHEL 9.", source: RN10("10.0") },
    { emoji: "🪜", product: "rhel10", title: "One step at a time", text: "No direct 8 → 10 upgrade: Leapp takes you 8.10 → 9.x → 10.x.", source: RN10("10.0") },
    { emoji: "🔑", product: "rhel10", title: "Valkey, not Redis", text: "RHEL 10 ships Valkey, the open source fork created after Redis changed its licence.", source: RN10("10.0") },
    { emoji: "👤", product: "rhel10", title: "Admin by default", text: "In the graphical installer, new users are given administrative privileges by default. You can uncheck the option when creating the account.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_installer_and_image_creation" },
    { emoji: "🕰️", product: "rhel10", title: "Images agree on time", text: "RHEL 10 disk images use UTC as their default time zone and C.UTF-8 as their default locale. Earlier images had inconsistent defaults.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_installer_and_image_creation" },
    { emoji: "💽", product: "rhel10", title: "No separate boot partition", text: "Public RHEL 10 disk images, such as AWS and KVM images, no longer have a separate /boot partition. This avoids running out of space on that partition.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_installer_and_image_creation" },
    { emoji: "☁️", product: "rhel10", title: "UEFI on AWS", text: "RHEL images on AWS can now boot with UEFI by default; previously they used legacy BIOS boot.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_installer_and_image_creation" },
    { emoji: "🔐", product: "rhel10", title: "A new SSH key default", text: "ssh-keygen now creates Ed25519 keys by default instead of RSA. In FIPS mode, RSA remains the default.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_security" },
    { emoji: "📦", product: "rhel10", title: "A lighter DNF download", text: "DNF no longer downloads the large repository file lists by default, saving space and time. It can load them when a command needs them.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_software_management" },
    { emoji: "📬", product: "rhel10", title: "Postfix changes database", text: "Postfix now defaults to LMDB instead of Berkeley DB, which is not available in RHEL 10. Existing Berkeley DB databases must be converted when upgrading.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_infrastructure_services" },
    { emoji: "🧰", product: "rhel10", title: "RAID checks on schedule", text: "The raid-check service is enabled by default, scheduling periodic RAID consistency checks without manual setup.", source: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/whats_new-rhel_10_0_new_features_and_enhancements_file_systems_and_storage" },
  ].concat(RHEL8.tidbits.map(t => ({ ...t, product: "rhel8" }))),
  legacy: LEGACY,
  more: { rhel10: MORE_RHEL10, rhel: MORE_RHEL9, rhel8: MORE_RHEL8, ocpv: MORE_OCPV },
};

// OpenShift Container Platform (shares the OpenShift page with OpenShift Virtualization)
Object.assign(window.DATA, { ocp: OCP.releases });
window.DATA.names.ocp = "Red Hat OpenShift";
window.DATA.blurbs.ocp = OCP.blurb;
window.DATA.blurbSources.ocp = OCP.blurbSources;
window.DATA.more.ocp = OCP.more;
window.DATA.tidbits.push(...OCP.tidbits.map(t => ({ ...t, product: "ocp" })));
