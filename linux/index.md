# 🐧 Linux Complete Learning Guide

Master Linux systems from beginner to system administrator level!

## 📋 Course Overview

Linux is the backbone of modern computing infrastructure. This comprehensive course covers everything from basic command line usage to advanced system administration, making you proficient in Linux environments.

### What You'll Learn:
- Linux fundamentals and architecture
- Command line mastery
- File system management
- User and permission management
- Process and service management
- Network configuration
- Shell scripting
- System monitoring and troubleshooting
- Security best practices

## 🎯 Prerequisites

- Basic computer literacy
- Understanding of operating system concepts
- Willingness to learn command-line interface

## 📚 Course Modules

### Module 1: Linux Fundamentals
**Duration: 2-3 hours**

#### 1.1 What is Linux?

Linux is a free, open-source operating system kernel created by Linus Torvalds in 1991. It's the foundation for many operating systems (distributions) used worldwide.

**Key Features:**
- Open source and free
- Stable and secure
- Multi-user and multitasking
- Portable across hardware platforms
- Strong community support
- Powerful command-line interface

**Linux vs Other Operating Systems:**

| Feature | Linux | Windows | macOS |
|---------|-------|---------|-------|
| Cost | Free | Paid | Paid (with hardware) |
| Source Code | Open | Closed | Closed |
| Customization | High | Limited | Limited |
| Security | Very High | Moderate | High |
| Hardware Support | Excellent | Excellent | Limited |

#### 1.2 Linux Distributions

**Popular Distributions:**
- **Ubuntu**: Beginner-friendly, great community support
- **CentOS/RHEL**: Enterprise-focused, stable
- **Debian**: Stable, large package repository
- **Fedora**: Cutting-edge features, Red Hat sponsored
- **Arch Linux**: Rolling release, highly customizable
- **openSUSE**: User-friendly, good for desktops and servers

#### 1.3 Linux Architecture

**System Components:**
1. **Kernel**: Core of the operating system
2. **Shell**: Command interpreter
3. **File System**: How data is organized
4. **Applications**: User programs and utilities

**Directory Structure:**
```
/               # Root directory
├── bin/        # Essential user binaries
├── boot/       # Boot loader files
├── dev/        # Device files
├── etc/        # System configuration files
├── home/       # User home directories
├── lib/        # Shared libraries
├── media/      # Removable media mount points
├── mnt/        # Temporary mount points
├── opt/        # Optional application software
├── proc/       # Process information
├── root/       # Root user home directory
├── sbin/       # System binaries
├── tmp/        # Temporary files
├── usr/        # User programs and data
└── var/        # Variable data files
```

#### 1.4 Getting Started with Linux

**Installation Options:**
1. **Dual Boot**: Install alongside existing OS
2. **Virtual Machine**: Run Linux inside another OS
3. **Live USB**: Run Linux without installation
4. **Cloud Instance**: Use Linux on cloud providers
5. **WSL**: Windows Subsystem for Linux

**Accessing Linux:**
- **GUI Desktop**: GNOME, KDE, XFCE
- **Terminal/Console**: Command-line interface
- **SSH**: Remote access over network

### Module 2: Command Line Basics
**Duration: 4-5 hours**

#### 2.1 Terminal and Shell

**Understanding the Shell:**
```bash
# Check current shell
echo $SHELL

# Available shells
cat /etc/shells

# Change shell
chsh -s /bin/zsh

# Shell prompt components
user@hostname:current_directory$ command
```

**Terminal Shortcuts:**
```bash
Ctrl + C    # Interrupt current command
Ctrl + D    # Exit shell or end input
Ctrl + Z    # Suspend current process
Ctrl + L    # Clear screen
Ctrl + R    # Search command history
Ctrl + A    # Move to beginning of line
Ctrl + E    # Move to end of line
Tab         # Auto-complete
↑/↓         # Navigate command history
```

#### 2.2 Basic Commands

**Navigation Commands:**
```bash
# Print working directory
pwd

# List directory contents
ls                  # Basic listing
ls -l              # Long format (detailed)
ls -la             # Include hidden files
ls -lh             # Human-readable file sizes
ls -lt             # Sort by modification time
ls -lr             # Reverse order

# Change directory
cd /home/user      # Absolute path
cd Documents       # Relative path
cd ..              # Parent directory
cd ~               # Home directory
cd -               # Previous directory
cd                 # Home directory (shortcut)

# Create directories
mkdir new_folder
mkdir -p path/to/nested/folders    # Create parent directories
mkdir folder1 folder2 folder3      # Multiple directories
```

**File Operations:**
```bash
# Create files
touch file.txt                     # Create empty file
touch file1.txt file2.txt         # Multiple files

# Copy files and directories
cp source.txt destination.txt      # Copy file
cp -r source_dir dest_dir         # Copy directory recursively
cp *.txt backup/                  # Copy all .txt files

# Move/rename files
mv oldname.txt newname.txt        # Rename file
mv file.txt /path/to/destination/ # Move file
mv *.log logs/                    # Move all .log files

# Remove files and directories
rm file.txt                       # Remove file
rm -i file.txt                    # Interactive removal (ask confirmation)
rm -r directory                   # Remove directory recursively
rm -rf directory                  # Force remove (be careful!)
rmdir empty_directory             # Remove empty directory
```

#### 2.3 File Content Operations

**Viewing File Contents:**
```bash
# Display entire file
cat file.txt                      # Show all content
cat -n file.txt                   # Show with line numbers

# Display file page by page
less file.txt                     # Navigate with arrows, q to quit
more file.txt                     # Similar to less (older)

# Display first/last lines
head file.txt                     # First 10 lines
head -n 20 file.txt              # First 20 lines
tail file.txt                     # Last 10 lines
tail -n 5 file.txt               # Last 5 lines
tail -f file.txt                 # Follow file changes (useful for logs)

# Count lines, words, characters
wc file.txt                       # Lines, words, characters
wc -l file.txt                    # Only lines
wc -w file.txt                    # Only words
wc -c file.txt                    # Only characters
```

**Text Processing:**
```bash
# Search in files
grep "pattern" file.txt           # Search for pattern
grep -i "pattern" file.txt        # Case-insensitive search
grep -r "pattern" directory/      # Recursive search
grep -n "pattern" file.txt        # Show line numbers
grep -v "pattern" file.txt        # Invert match (exclude pattern)

# Sort and unique
sort file.txt                     # Sort lines alphabetically
sort -n file.txt                  # Numerical sort
sort -r file.txt                  # Reverse sort
uniq file.txt                     # Remove duplicate adjacent lines
sort file.txt | uniq              # Sort and remove duplicates

# Cut and paste
cut -d',' -f1 file.csv           # Extract first field (comma-separated)
cut -c1-10 file.txt              # Extract characters 1-10

# Replace text
sed 's/old/new/' file.txt        # Replace first occurrence per line
sed 's/old/new/g' file.txt       # Replace all occurrences
sed -i 's/old/new/g' file.txt    # Edit file in place
```

#### 2.4 Redirection and Pipes

**Input/Output Redirection:**
```bash
# Redirect output
command > file.txt               # Redirect stdout to file (overwrite)
command >> file.txt              # Redirect stdout to file (append)
command 2> error.log             # Redirect stderr to file
command > output.txt 2> error.log  # Redirect both stdout and stderr
command &> all.log               # Redirect both to same file

# Redirect input
command < input.txt              # Use file as input
command << EOF                   # Here document
line 1
line 2
EOF
```

**Pipes and Command Chaining:**
```bash
# Pipe output to another command
ls -l | grep ".txt"              # List files and filter for .txt
ps aux | grep python             # Show processes and filter for python
cat file.txt | sort | uniq       # Chain multiple commands

# Command chaining
command1 && command2             # Run command2 only if command1 succeeds
command1 || command2             # Run command2 only if command1 fails
command1 ; command2              # Run both commands sequentially
```

### Module 3: File System Management
**Duration: 3-4 hours**

#### 3.1 File System Structure

**Understanding File Types:**
```bash
# Check file types
file filename                    # Identify file type
ls -l                           # Long listing shows file types

# File type indicators in ls -l:
# -  Regular file
# d  Directory
# l  Symbolic link
# c  Character device
# b  Block device
# p  Named pipe
# s  Socket
```

**File Permissions:**
```bash
# Permission format: rwxrwxrwx
# r = read (4), w = write (2), x = execute (1)
# First group: owner, second: group, third: others

# View permissions
ls -l file.txt
# -rw-r--r-- 1 user group 1234 date file.txt

# Change permissions
chmod 755 file.txt               # rwxr-xr-x
chmod u+x file.txt               # Add execute for user
chmod g-w file.txt               # Remove write for group
chmod o+r file.txt               # Add read for others
chmod a+x file.txt               # Add execute for all

# Change ownership
chown user:group file.txt        # Change user and group
chown user file.txt              # Change only user
chgrp group file.txt             # Change only group
```

#### 3.2 Links and File Operations

**Hard and Symbolic Links:**
```bash
# Hard link (points to same inode)
ln original.txt hardlink.txt

# Symbolic link (points to filename)
ln -s original.txt symlink.txt
ln -s /full/path/to/file.txt symlink.txt

# Check links
ls -li                          # Show inode numbers
readlink symlink.txt            # Show target of symbolic link
```

**Advanced File Operations:**
```bash
# Find files
find /path -name "*.txt"        # Find by name
find /path -type f              # Find files only
find /path -type d              # Find directories only
find /path -size +100M          # Find files larger than 100MB
find /path -mtime -7            # Find files modified in last 7 days
find /path -user username       # Find files owned by user

# Locate files (using database)
locate filename                 # Fast file search
updatedb                        # Update locate database (as root)

# Which and whereis
which command                   # Find command location
whereis command                 # Find command, source, and manual locations
```

#### 3.3 Disk Usage and Management

**Disk Space Commands:**
```bash
# Check disk usage
df -h                           # Show disk space usage
df -i                           # Show inode usage
du -h directory                 # Show directory size
du -sh *                        # Show size of all items in current directory
du -h --max-depth=1            # Show size one level deep

# Monitor disk usage
watch df -h                     # Monitor disk space in real-time
ncdu                           # Interactive disk usage analyzer (if installed)
```

**File System Operations:**
```bash
# Mount and unmount
mount /dev/sdb1 /mnt/usb       # Mount device
umount /mnt/usb                # Unmount
mount -t ext4 /dev/sdb1 /mnt   # Mount with specific filesystem type

# Check mounted filesystems
mount                          # Show all mounted filesystems
cat /proc/mounts              # Show kernel view of mounts
lsblk                         # List block devices

# File system check
fsck /dev/sdb1                # Check filesystem (unmount first)
fsck -y /dev/sdb1             # Auto-answer yes to prompts
```

### Module 4: User and Group Management
**Duration: 3-4 hours**

#### 4.1 User Accounts

**User Information:**
```bash
# Current user information
whoami                         # Current username
id                            # User and group IDs
groups                        # Groups current user belongs to
finger username               # Detailed user information (if available)

# User database files
cat /etc/passwd               # User account information
cat /etc/shadow               # Password hashes (root only)
cat /etc/group                # Group information
```

**Managing Users:**
```bash
# Add user (as root or with sudo)
useradd username              # Basic user creation
useradd -m -s /bin/bash username  # Create with home directory and shell
useradd -g group username     # Add user to primary group

# Set password
passwd username               # Set password for user
passwd                       # Change current user's password

# Modify user
usermod -g newgroup username  # Change primary group
usermod -aG group username    # Add to additional group
usermod -s /bin/zsh username  # Change shell
usermod -l newname oldname    # Rename user

# Delete user
userdel username              # Delete user (keep home directory)
userdel -r username           # Delete user and home directory
```

#### 4.2 Group Management

**Managing Groups:**
```bash
# Create group
groupadd groupname            # Create new group
groupadd -g 1001 groupname    # Create with specific GID

# Modify group
groupmod -n newname oldname   # Rename group

# Delete group
groupdel groupname            # Delete group

# Add user to group
gpasswd -a username groupname # Add user to group
gpasswd -d username groupname # Remove user from group
```

#### 4.3 Sudo and Privileges

**Using Sudo:**
```bash
# Run command as another user
sudo command                  # Run as root
sudo -u username command      # Run as specific user
sudo -i                       # Interactive root shell
sudo su -                     # Switch to root user

# Sudo configuration
sudo visudo                   # Edit sudoers file safely
cat /etc/sudoers             # View sudo configuration
```

**Sudoers File Examples:**
```bash
# User privilege specification
username ALL=(ALL:ALL) ALL   # User can run any command as any user

# Group privilege
%admin ALL=(ALL) ALL          # Members of admin group can run any command

# Command-specific privileges
username ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart nginx
```

### Module 5: Process Management
**Duration: 4-5 hours**

#### 5.1 Understanding Processes

**Process Information:**
```bash
# View running processes
ps                           # Current user's processes
ps aux                       # All processes (detailed)
ps -ef                       # All processes (different format)
ps -u username               # Processes for specific user

# Real-time process monitoring
top                          # Interactive process viewer
htop                         # Enhanced top (if installed)
atop                         # Advanced system monitor

# Process tree
pstree                       # Show process tree
pstree -p                    # Show with PIDs
```

**Process States:**
- **R**: Running
- **S**: Sleeping (interruptible)
- **D**: Sleeping (uninterruptible)
- **T**: Stopped
- **Z**: Zombie
- **X**: Dead

#### 5.2 Process Control

**Managing Processes:**
```bash
# Kill processes
kill PID                     # Terminate process (SIGTERM)
kill -9 PID                  # Force kill (SIGKILL)
kill -15 PID                 # Graceful termination (SIGTERM)
killall process_name         # Kill all processes with name
pkill pattern                # Kill processes matching pattern

# Background and foreground
command &                    # Run in background
jobs                         # List background jobs
fg %1                        # Bring job 1 to foreground
bg %1                        # Send job 1 to background
nohup command &              # Run command immune to hangups

# Process priority
nice -n 10 command           # Run with lower priority
renice 5 PID                 # Change priority of running process
```

#### 5.3 System Monitoring

**System Resources:**
```bash
# Memory usage
free -h                      # Memory usage in human-readable format
cat /proc/meminfo           # Detailed memory information

# CPU information
lscpu                        # CPU information
cat /proc/cpuinfo           # Detailed CPU information
uptime                       # System uptime and load average

# System load
w                           # Who is logged in and what they're doing
uptime                      # System uptime and load
cat /proc/loadavg           # Load average

# I/O statistics
iostat                       # I/O statistics (if sysstat installed)
iotop                        # I/O usage by process (if installed)
```

#### 5.4 Scheduling Tasks

**Cron Jobs:**
```bash
# Edit crontab
crontab -e                   # Edit current user's crontab
crontab -l                   # List current user's cron jobs
crontab -r                   # Remove current user's crontab

# System-wide cron
cat /etc/crontab            # System crontab
ls /etc/cron.d/             # Additional cron files
ls /etc/cron.daily/         # Daily scripts
ls /etc/cron.weekly/        # Weekly scripts
ls /etc/cron.monthly/       # Monthly scripts
```

**Crontab Format:**
```bash
# Minute Hour Day Month DayOfWeek Command
# 0-59   0-23 1-31 1-12  0-7 (0 and 7 are Sunday)

# Examples:
0 2 * * *           /path/to/script.sh    # Daily at 2:00 AM
30 14 * * 1-5       /path/to/script.sh    # Weekdays at 2:30 PM
0 0 1 * *           /path/to/script.sh    # First day of every month
*/15 * * * *        /path/to/script.sh    # Every 15 minutes
0 9-17 * * 1-5      /path/to/script.sh    # Every hour from 9-5, Mon-Fri
```

**At Command:**
```bash
# Schedule one-time jobs
at 2:30 PM                   # Schedule job for 2:30 PM today
at now + 5 minutes           # Schedule job for 5 minutes from now
at 10:00 PM tomorrow         # Schedule job for tomorrow 10 PM

# At prompt, enter commands, then Ctrl+D to save
at> /path/to/script.sh
at> 

# Manage at jobs
atq                          # List pending jobs
atrm job_number             # Remove job
```

### Module 6: Network Configuration
**Duration: 3-4 hours**

#### 6.1 Network Basics

**Network Information:**
```bash
# Network interfaces
ip addr show                 # Show all network interfaces
ip a                         # Short form
ifconfig                     # Traditional interface configuration (if available)

# Routing table
ip route show                # Show routing table
route -n                     # Traditional route command

# Network statistics
netstat -tuln               # Show listening ports
netstat -i                  # Interface statistics
ss -tuln                    # Modern replacement for netstat
```

**Network Configuration:**
```bash
# Configure interface (temporary)
ip addr add 192.168.1.100/24 dev eth0    # Add IP address
ip link set eth0 up                       # Bring interface up
ip link set eth0 down                     # Bring interface down

# Add route
ip route add 192.168.2.0/24 via 192.168.1.1

# DNS configuration
cat /etc/resolv.conf         # DNS servers
systemd-resolve --status     # SystemD DNS status (Ubuntu/newer systems)
```

#### 6.2 Network Troubleshooting

**Connectivity Testing:**
```bash
# Ping
ping google.com              # Test connectivity
ping -c 4 8.8.8.8           # Send 4 packets to Google DNS

# Trace route
traceroute google.com        # Trace path to destination
tracepath google.com         # Alternative trace command

# Port testing
telnet hostname port         # Test TCP connection
nc -zv hostname port         # Test port with netcat
nmap hostname               # Port scanning (if installed)

# DNS lookup
nslookup google.com         # DNS lookup
dig google.com              # Detailed DNS information
host google.com             # Simple DNS lookup
```

**Network Services:**
```bash
# Check listening services
netstat -tuln | grep :80    # Check if port 80 is listening
ss -tuln | grep :22         # Check SSH port

# Check network connections
netstat -an                 # All connections
ss -an                      # All connections (modern)
lsof -i                     # List open network files
```

#### 6.3 Firewall Configuration

**UFW (Ubuntu Firewall):**
```bash
# Enable/disable firewall
sudo ufw enable             # Enable firewall
sudo ufw disable            # Disable firewall
sudo ufw status             # Check firewall status

# Allow/deny rules
sudo ufw allow 22           # Allow SSH
sudo ufw allow ssh          # Allow SSH by name
sudo ufw allow from 192.168.1.0/24  # Allow from subnet
sudo ufw deny 23            # Deny telnet

# Application profiles
sudo ufw app list           # List available profiles
sudo ufw allow 'Apache Full'  # Allow Apache
```

**iptables (Advanced):**
```bash
# View rules
iptables -L                 # List all rules
iptables -L -n              # List with numeric output

# Basic rules
iptables -A INPUT -p tcp --dport 22 -j ACCEPT    # Allow SSH
iptables -A INPUT -p tcp --dport 80 -j ACCEPT    # Allow HTTP
iptables -A INPUT -j DROP                        # Drop all other input

# Save rules (varies by distribution)
iptables-save > /etc/iptables/rules.v4          # Debian/Ubuntu
service iptables save                            # CentOS/RHEL
```

### Module 7: Shell Scripting
**Duration: 5-6 hours**

#### 7.1 Bash Scripting Basics

**Creating Your First Script:**
```bash
#!/bin/bash
# This is a comment

echo "Hello, World!"
echo "Current date: $(date)"
echo "Current user: $(whoami)"
echo "Current directory: $(pwd)"
```

**Script Execution:**
```bash
# Make script executable
chmod +x script.sh

# Run script
./script.sh                 # From current directory
bash script.sh              # Using bash interpreter
sh script.sh                # Using sh interpreter
```

**Variables:**
```bash
#!/bin/bash

# Variable assignment (no spaces around =)
name="John Doe"
age=25
today=$(date +%Y-%m-%d)

# Using variables
echo "Name: $name"
echo "Age: ${age} years old"
echo "Today is: $today"

# Read user input
read -p "Enter your name: " user_name
echo "Hello, $user_name!"

# Command line arguments
echo "Script name: $0"
echo "First argument: $1"
echo "Second argument: $2"
echo "All arguments: $@"
echo "Number of arguments: $#"
```

#### 7.2 Control Structures

**Conditional Statements:**
```bash
#!/bin/bash

# If statement
age=18
if [ $age -ge 18 ]; then
    echo "You are an adult"
elif [ $age -ge 13 ]; then
    echo "You are a teenager"
else
    echo "You are a child"
fi

# String comparison
name="Alice"
if [ "$name" = "Alice" ]; then
    echo "Hello Alice!"
fi

# File tests
file="test.txt"
if [ -f "$file" ]; then
    echo "File exists"
fi

if [ -d "/home/user" ]; then
    echo "Directory exists"
fi

# Multiple conditions
if [ $age -gt 18 ] && [ "$name" = "Alice" ]; then
    echo "Adult Alice"
fi

if [ $age -lt 18 ] || [ "$name" = "Bob" ]; then
    echo "Minor or Bob"
fi
```

**Loops:**
```bash
#!/bin/bash

# For loop with range
for i in {1..5}; do
    echo "Number: $i"
done

# For loop with list
fruits=("apple" "banana" "orange")
for fruit in "${fruits[@]}"; do
    echo "Fruit: $fruit"
done

# For loop with command output
for file in $(ls *.txt); do
    echo "Processing: $file"
done

# While loop
counter=1
while [ $counter -le 5 ]; do
    echo "Counter: $counter"
    ((counter++))
done

# Until loop
counter=1
until [ $counter -gt 5 ]; do
    echo "Counter: $counter"
    ((counter++))
done

# Break and continue
for i in {1..10}; do
    if [ $i -eq 5 ]; then
        continue    # Skip iteration
    fi
    if [ $i -eq 8 ]; then
        break       # Exit loop
    fi
    echo $i
done
```

#### 7.3 Functions and Advanced Features

**Functions:**
```bash
#!/bin/bash

# Function definition
greet() {
    echo "Hello, $1!"
}

# Function with return value
add_numbers() {
    local num1=$1
    local num2=$2
    local result=$((num1 + num2))
    echo $result
}

# Function with local variables
calculate_area() {
    local length=$1
    local width=$2
    local area=$((length * width))
    echo "Area: $area"
}

# Using functions
greet "Alice"
sum=$(add_numbers 5 3)
echo "Sum: $sum"
calculate_area 10 20
```

**Arrays:**
```bash
#!/bin/bash

# Array declaration
fruits=("apple" "banana" "orange")
numbers=(1 2 3 4 5)

# Access elements
echo "First fruit: ${fruits[0]}"
echo "All fruits: ${fruits[@]}"
echo "Array length: ${#fruits[@]}"

# Add elements
fruits+=("grape")
fruits[10]="mango"

# Loop through array
for fruit in "${fruits[@]}"; do
    echo "Fruit: $fruit"
done

# Associative arrays (bash 4+)
declare -A person
person[name]="Alice"
person[age]=25
person[city]="New York"

echo "Name: ${person[name]}"
echo "All keys: ${!person[@]}"
echo "All values: ${person[@]}"
```

#### 7.4 Error Handling and Best Practices

**Error Handling:**
```bash
#!/bin/bash

# Exit on error
set -e                      # Exit on any error
set -u                      # Exit on undefined variable
set -o pipefail            # Exit on pipe failure

# Custom error handling
backup_file() {
    local source=$1
    local dest=$2
    
    if [ ! -f "$source" ]; then
        echo "Error: Source file '$source' does not exist" >&2
        return 1
    fi
    
    if cp "$source" "$dest"; then
        echo "Backup successful: $source -> $dest"
        return 0
    else
        echo "Error: Backup failed" >&2
        return 1
    fi
}

# Using the function
if backup_file "important.txt" "backup/important.txt"; then
    echo "Backup completed successfully"
else
    echo "Backup failed"
    exit 1
fi

# Trap for cleanup
cleanup() {
    echo "Cleaning up..."
    rm -f /tmp/temp_file
}

trap cleanup EXIT          # Run cleanup on script exit
```

**Script Template:**
```bash
#!/bin/bash

# Script: example_script.sh
# Description: Example script with best practices
# Author: Your Name
# Date: $(date)

set -euo pipefail          # Strict error handling

# Global variables
readonly SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_NAME="$(basename "$0")"

# Functions
usage() {
    cat << EOF
Usage: $SCRIPT_NAME [OPTIONS] [ARGUMENTS]

Description of the script

OPTIONS:
    -h, --help      Show this help message
    -v, --verbose   Enable verbose output
    -f, --file      Specify input file

EXAMPLES:
    $SCRIPT_NAME -f input.txt
    $SCRIPT_NAME --verbose --file data.csv
EOF
}

log() {
    echo "[$(date +'%Y-%m-%d %H:%M:%S')] $*" >&2
}

main() {
    local verbose=false
    local input_file=""
    
    # Parse command line arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            -h|--help)
                usage
                exit 0
                ;;
            -v|--verbose)
                verbose=true
                shift
                ;;
            -f|--file)
                input_file="$2"
                shift 2
                ;;
            *)
                echo "Unknown option: $1" >&2
                usage
                exit 1
                ;;
        esac
    done
    
    # Validate arguments
    if [[ -z "$input_file" ]]; then
        echo "Error: Input file is required" >&2
        usage
        exit 1
    fi
    
    if [[ ! -f "$input_file" ]]; then
        echo "Error: File '$input_file' does not exist" >&2
        exit 1
    fi
    
    # Main script logic
    if [[ "$verbose" == true ]]; then
        log "Processing file: $input_file"
    fi
    
    # Your script logic here
    echo "Processing completed successfully"
}

# Run main function with all arguments
main "$@"
```

### Module 8: System Services and Init Systems
**Duration: 3-4 hours**

#### 8.1 SystemD (Modern Linux Systems)

**Service Management:**
```bash
# Service status
systemctl status service_name       # Check service status
systemctl is-active service_name    # Check if service is running
systemctl is-enabled service_name   # Check if service is enabled

# Start/stop services
systemctl start service_name        # Start service
systemctl stop service_name         # Stop service
systemctl restart service_name      # Restart service
systemctl reload service_name       # Reload configuration

# Enable/disable services
systemctl enable service_name       # Enable service at boot
systemctl disable service_name      # Disable service at boot

# List services
systemctl list-units --type=service # List all services
systemctl list-units --failed       # List failed services
```

**Creating Custom Services:**
```bash
# Create service file: /etc/systemd/system/myapp.service
[Unit]
Description=My Application
After=network.target

[Service]
Type=simple
User=myuser
WorkingDirectory=/opt/myapp
ExecStart=/opt/myapp/start.sh
ExecReload=/bin/kill -HUP $MAINPID
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target

# Reload systemd and start service
systemctl daemon-reload
systemctl enable myapp.service
systemctl start myapp.service
```

**Logs with Journalctl:**
```bash
# View logs
journalctl                          # All logs
journalctl -u service_name          # Logs for specific service
journalctl -f                       # Follow logs (like tail -f)
journalctl --since "1 hour ago"     # Logs from last hour
journalctl --since yesterday        # Logs since yesterday
journalctl -p err                   # Only error messages
journalctl --disk-usage            # Check log disk usage
```

#### 8.2 System Initialization

**Boot Process:**
1. **BIOS/UEFI**: Hardware initialization
2. **Bootloader**: (GRUB) Load kernel
3. **Kernel**: Initialize hardware and mount root filesystem
4. **Init System**: (systemd) Start services and user space

**Runlevels/Targets:**
```bash
# SystemD targets (equivalent to runlevels)
systemctl get-default               # Get default target
systemctl set-default multi-user.target  # Set default target
systemctl isolate rescue.target    # Switch to rescue mode

# Common targets:
# poweroff.target     (runlevel 0)
# rescue.target       (runlevel 1)
# multi-user.target   (runlevel 3)
# graphical.target    (runlevel 5)
# reboot.target       (runlevel 6)
```

### Module 9: System Monitoring and Performance
**Duration: 4-5 hours**

#### 9.1 System Performance Monitoring

**CPU Monitoring:**
```bash
# Real-time CPU usage
top                                 # Traditional process viewer
htop                                # Enhanced process viewer
atop                                # Advanced system monitor

# CPU information and usage
lscpu                               # CPU architecture information
cat /proc/cpuinfo                   # Detailed CPU information
mpstat                              # CPU statistics (if sysstat installed)
sar -u 1 5                         # CPU usage every 1 second, 5 times
```

**Memory Monitoring:**
```bash
# Memory usage
free -h                             # Human-readable memory usage
cat /proc/meminfo                   # Detailed memory information
vmstat 1 5                         # Virtual memory statistics
sar -r 1 5                         # Memory usage statistics

# Process memory usage
ps aux --sort=-%mem | head          # Top memory-consuming processes
pmap PID                            # Memory map of process
```

**Disk I/O Monitoring:**
```bash
# Disk usage
df -h                               # Filesystem disk usage
du -sh /*                          # Directory sizes
lsblk                              # Block device information

# I/O statistics
iostat -x 1 5                      # Extended I/O statistics
iotop                              # I/O usage by process
sar -d 1 5                         # Disk activity statistics

# Disk performance
hdparm -tT /dev/sda                # Test disk performance
dd if=/dev/zero of=testfile bs=1G count=1 oflag=direct  # Write test
```

#### 9.2 Log File Analysis

**System Logs:**
```bash
# Log file locations
/var/log/syslog                     # System messages (Debian/Ubuntu)
/var/log/messages                   # System messages (RHEL/CentOS)
/var/log/auth.log                   # Authentication logs
/var/log/kern.log                   # Kernel messages
/var/log/dmesg                      # Boot messages

# Analyzing logs
tail -f /var/log/syslog            # Follow system log
grep "error" /var/log/syslog       # Search for errors
awk '/error/ {print $1, $2, $3, $NF}' /var/log/syslog  # Extract error info

# Log rotation
cat /etc/logrotate.conf            # Log rotation configuration
logrotate -d /etc/logrotate.conf   # Debug log rotation
```

**Application Logs:**
```bash
# Web server logs
tail -f /var/log/apache2/access.log  # Apache access log
tail -f /var/log/nginx/error.log     # Nginx error log

# Database logs
tail -f /var/log/mysql/error.log     # MySQL error log
tail -f /var/log/postgresql/postgresql-*.log  # PostgreSQL log

# Application-specific logs
journalctl -u application.service   # SystemD service logs
```

#### 9.3 Performance Tuning

**System Optimization:**
```bash
# Kernel parameters
sysctl -a                          # View all kernel parameters
sysctl vm.swappiness               # Check swap usage tendency
echo 'vm.swappiness=10' >> /etc/sysctl.conf  # Reduce swap usage

# Network tuning
sysctl net.core.rmem_max           # Receive buffer size
sysctl net.core.wmem_max           # Send buffer size

# File system tuning
tune2fs -l /dev/sda1               # View filesystem parameters
mount -o noatime,nodiratime /dev/sda1 /mnt  # Mount with performance options
```

**Process Optimization:**
```bash
# Process priority
nice -n -10 important_process      # Run with higher priority
renice -5 PID                      # Change priority of running process

# CPU affinity
taskset -c 0,1 process_name        # Bind process to specific CPUs
taskset -p 0x3 PID                 # Set CPU affinity for running process
```

### Module 10: Security and System Administration
**Duration: 4-5 hours**

#### 10.1 User Security

**Password Security:**
```bash
# Password policies
cat /etc/login.defs                # Default password settings
chage -l username                  # Check password aging info
chage -M 90 username               # Set password expiry to 90 days

# Account security
usermod -L username                # Lock user account
usermod -U username                # Unlock user account
passwd -l username                 # Lock password
passwd -u username                 # Unlock password

# Login monitoring
last                               # Show last logins
lastb                              # Show failed login attempts
who                                # Currently logged in users
w                                  # Detailed current user info
```

**SSH Security:**
```bash
# SSH configuration (/etc/ssh/sshd_config)
# Recommended security settings:
Port 2222                          # Change default port
PermitRootLogin no                 # Disable root login
PasswordAuthentication no          # Use key-based auth only
MaxAuthTries 3                     # Limit auth attempts
ClientAliveInterval 300            # Timeout idle connections

# SSH key management
ssh-keygen -t ed25519 -C "user@host"  # Generate SSH key pair
ssh-copy-id user@remote_host           # Copy public key to remote host
ssh-add ~/.ssh/id_ed25519             # Add key to SSH agent

# SSH security
fail2ban-client status ssh         # Check SSH protection status (if installed)
```

#### 10.2 File System Security

**File Permissions and ACLs:**
```bash
# Advanced permissions
chmod u+s file                     # Set SUID bit
chmod g+s directory                # Set SGID bit
chmod +t directory                 # Set sticky bit

# Access Control Lists (ACLs)
getfacl file                       # View ACL
setfacl -m u:username:rw file      # Grant user read/write access
setfacl -m g:groupname:r file      # Grant group read access
setfacl -x u:username file         # Remove user ACL
setfacl -b file                    # Remove all ACLs

# File attributes
lsattr file                        # List file attributes
chattr +i file                     # Make file immutable
chattr -i file                     # Remove immutable attribute
```

**File Integrity:**
```bash
# Checksums
md5sum file                        # Generate MD5 checksum
sha256sum file                     # Generate SHA256 checksum
sha256sum -c checksums.txt         # Verify checksums

# File monitoring
inotifywait -m /path/to/watch      # Monitor file changes
auditctl -w /etc/passwd -p wa      # Audit file access (if auditd installed)
```

#### 10.3 Network Security

**Port Security:**
```bash
# Port scanning
nmap localhost                     # Scan local ports
nmap -sS target_host              # SYN scan
netstat -tuln                     # Show listening ports
ss -tuln                          # Modern netstat alternative

# Service hardening
systemctl disable unnecessary_service  # Disable unused services
systemctl mask service_name           # Prevent service from starting
```

**Network Monitoring:**
```bash
# Network connections
netstat -an | grep ESTABLISHED    # Show established connections
ss -an state established          # Show established connections (modern)
lsof -i                          # Show network connections by process

# Traffic monitoring
tcpdump -i eth0                   # Capture network traffic
iftop                            # Real-time network usage (if installed)
nethogs                          # Network usage by process (if installed)
```

#### 10.4 System Updates and Maintenance

**Package Management Security:**
```bash
# Ubuntu/Debian
apt update                        # Update package lists
apt upgrade                       # Upgrade packages
apt autoremove                    # Remove unnecessary packages
unattended-upgrades              # Automatic security updates

# CentOS/RHEL
yum update                        # Update packages
yum security                     # Security-related updates only
dnf update                       # Fedora package manager

# Package verification
dpkg --verify package_name        # Verify package integrity (Debian)
rpm -V package_name               # Verify package integrity (RPM)
```

**System Backup:**
```bash
# File backup
tar -czf backup.tar.gz /important/data  # Create compressed archive
rsync -av /source/ /destination/        # Synchronize directories
rsync -av --delete /source/ /destination/  # Mirror directories

# System backup
dd if=/dev/sda of=/backup/disk.img      # Full disk backup
dump -0u -f /backup/filesystem.dump /dev/sda1  # Filesystem backup (if available)
```

### 🎯 Practical Projects

#### Project 1: System Monitoring Script
Create a comprehensive system monitoring script that checks:
- CPU and memory usage
- Disk space
- Network connectivity
- Running services
- Log file errors
- Generate reports and alerts

#### Project 2: Automated Backup Solution
Build an automated backup system that:
- Backs up important directories
- Rotates old backups
- Sends notifications
- Verifies backup integrity
- Handles remote backups

#### Project 3: Web Server Setup and Hardening
Set up and secure a web server:
- Install and configure Apache/Nginx
- Configure SSL certificates
- Implement security headers
- Set up monitoring and logging
- Create maintenance scripts

#### Project 4: User Management System
Create a user management system that:
- Automates user creation/deletion
- Manages group memberships
- Sets up home directories
- Configures SSH access
- Generates reports

### 🔧 Troubleshooting Guide

#### Common Issues and Solutions

**Boot Problems:**
```bash
# Boot into recovery mode
# Edit GRUB entry and add: single or init=/bin/bash

# Check boot logs
journalctl -b                     # Current boot logs
journalctl -b -1                  # Previous boot logs
dmesg                            # Kernel messages

# File system check
fsck /dev/sda1                   # Check and repair filesystem
mount -o remount,rw /            # Remount root as read-write
```

**Performance Issues:**
```bash
# Identify resource usage
top                              # CPU usage
iotop                           # I/O usage
iftop                           # Network usage
ps aux --sort=-%cpu | head      # CPU-intensive processes
ps aux --sort=-%mem | head      # Memory-intensive processes

# Check system load
uptime                          # Load average
cat /proc/loadavg              # Detailed load info
vmstat 1 5                     # System statistics
```

**Network Problems:**
```bash
# Basic connectivity
ping 8.8.8.8                   # Test internet connectivity
ping gateway_ip                # Test local network
traceroute google.com          # Trace network path

# DNS issues
nslookup google.com            # Test DNS resolution
cat /etc/resolv.conf           # Check DNS configuration
systemctl status systemd-resolved  # Check DNS service

# Service issues
systemctl status service_name  # Check service status
journalctl -u service_name     # Check service logs
netstat -tuln | grep port     # Check if port is listening
```

### 📖 Additional Resources

#### Official Documentation
- [Linux Documentation Project](https://tldp.org/)
- [Ubuntu Documentation](https://help.ubuntu.com/)
- [Red Hat Documentation](https://access.redhat.com/documentation/)
- [Arch Linux Wiki](https://wiki.archlinux.org/)

#### Books
- "The Linux Command Line" by William Shotts
- "Linux System Administration" by Tom Adelstein
- "UNIX and Linux System Administration Handbook" by Evi Nemeth
- "Linux Bible" by Christopher Negus

#### Online Resources
- [Linux Journey](https://linuxjourney.com/)
- [OverTheWire Wargames](https://overthewire.org/wargames/)
- [Explain Shell](https://explainshell.com/)
- [Linux Academy](https://linuxacademy.com/)

#### Practice Environments
- VirtualBox/VMware with Linux VMs
- Cloud providers (AWS, Google Cloud, Azure)
- Docker containers
- WSL (Windows Subsystem for Linux)

### ✅ Course Completion Checklist

- [ ] Understand Linux architecture and distributions
- [ ] Master command line navigation and file operations
- [ ] Manage users, groups, and permissions
- [ ] Control processes and services
- [ ] Configure network settings
- [ ] Write effective shell scripts
- [ ] Monitor system performance
- [ ] Implement security best practices
- [ ] Set up automated tasks and services
- [ ] Complete all practical projects
- [ ] Troubleshoot common system issues

**Congratulations!** 🎉 You've completed the Linux course! You now have the skills to effectively use and administer Linux systems, from basic operations to advanced system administration.

### 🚀 Next Steps

- Study for Linux certifications (LPIC, CompTIA Linux+, RHCE)
- Explore container technologies (Docker, Kubernetes)
- Learn configuration management (Ansible, Puppet, Chef)
- Study cloud platforms and DevOps practices
- Contribute to open-source Linux projects
- Specialize in areas like security, networking, or performance tuning
- Practice on different Linux distributions
- Set up home lab environment for continued learning
