# LINUX-NOTES

## Commands I Practiced

### Navigation
- `pwd` - show the current folder
- `cd ~` - go to the home folder
- `cd ..` - go up one folder
- `cd <folder>` - go into a folder
- `ls` - list files
- `ls -l` - list files with details
- `ls -la` - list all files, including hidden ones

### Files and folders
- `mkdir <name>` - create a folder
- `mkdir -p a/b/c` - create nested folders
- `touch <file>` - create an empty file
- `cp <src> <dest>` - copy a file
- `mv <src> <dest>` - rename or move a file
- `rm <file>` - delete a file
- `rm -r <folder>` - delete a folder and its contents
- `nano <file>` - edit a file in the terminal
- `cat > file << EOF` - create a file from typed text

### Reading files
- `cat <file>` - show the whole file
- `less <file>` - scroll through a file
- `head <file>` / `head -n 3 <file>` - show the first lines
- `tail <file>` / `tail -n 3 <file>` - show the last lines
- `tail -f <file>` - follow a file live (Ctrl+C to stop)

### Searching
- `grep "ERROR" <file>` - find lines with a word
- `grep -i` - ignore upper/lower case
- `grep -n` - show line numbers
- `grep -v` - show lines that do not match
- `grep -c` - count matching lines
- `grep -r "ERROR" <folder>` - search inside a folder

### Permissions
- `chmod u+x <file>` - give the owner execute permission
- `chmod +x <file>` - make a file executable
- `sudo chown <user> <file>` - change the file owner

### System info
- `whoami` - show my username
- `echo $HOME`, `echo $USER`, `echo $PATH` - show environment variables
- `df -h` - show disk space
- `uptime` - show how long the system has been running
- `ps aux` - list running processes
- `ps aux --sort=-%mem` - sort processes by memory use

### SSH
- `ssh-keygen -t ed25519 -C "email"` - create an SSH key
- `cat ~/.ssh/id_ed25519.pub` - show my public key
- `ssh user@host` - log in to a server

---

## Tasks

### 1. Create an SSH key and send only the public key to the trainer.
```bash
ssh-keygen -t ed25519 -C "220490131004.nij@gmail.com"
```
Creates the key pair in `~/.ssh/`.
```bash
cat ~/.ssh/id_ed25519.pub
```
Shows the public key, which is the only one I send to the trainer.

### 2. Log in to the practice server with SSH.
```bash
ssh nijbhavsar@192.168.1.100
```
Connects to the server over SSH.

### 3. Find folder, username, free disk space and uptime.
```bash
pwd
```
Shows the folder I am in.
```bash
whoami
```
Shows my username.
```bash
df -h ~
```
Shows free disk space in human-readable sizes.
```bash
uptime
```
Shows how long the system has been running.

### 4. Make `~/practice`, create three files, rename one, copy one, delete one.
```bash
mkdir -p ~/practice
```
Creates the practice folder.
```bash
cd ~/practice
```
Goes into the folder.
```bash
touch file1.txt file2.txt file3.txt
```
Creates three empty files.
```bash
mv file1.txt first.txt
```
Renames `file1.txt` to `first.txt`.
```bash
cp file2.txt file2-copy.txt
```
Copies `file2.txt`.
```bash
rm file3.txt
```
Deletes `file3.txt`.
```bash
ls -l
```
Checks the result.

### 5. Read the last 20 lines of a log file, then count lines with "error".
```bash
sudo tail -n 20 /var/log/syslog
```
Shows the last 20 lines of the log.
```bash
sudo tail -n 20 /var/log/syslog | grep -iwc "error"
```
Counts the lines containing the word "error" (result: 0).

### 6. List running processes and find the one using the most memory.
```bash
ps aux
```
Lists all running processes.
```bash
ps aux --sort=-%mem | head -n 10
```
Sorts by memory use and shows the top 10; the first row uses the most memory.

### 7. Create a script, see it cannot run, fix it with `chmod +x`, run it.
```bash
nano hello.sh
```
Creates the script file.
```bash
./hello.sh
```
Fails with `Permission denied` because the file is not executable.
```bash
chmod +x hello.sh
```
Gives the file execute permission.
```bash
./hello.sh
```
Runs the script successfully.

### 8. Copy a file from my laptop to the server with `scp`
Run this on my laptop (not on the server):
```bash
scp hello.txt nijbhavsar@192.168.1.100:~/practice/
```
Copies `hello.txt` from my laptop to the `~/practice` folder on the server.
```bash
ls ~/practice
```
Run on the server to check that the file arrived.