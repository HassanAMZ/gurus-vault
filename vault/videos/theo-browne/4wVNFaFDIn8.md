---
guru: theo-browne
id: 4wVNFaFDIn8
title: "MacOS Is Making Your Mac Slow"
date: 20260820
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:48
url: https://www.youtube.com/watch?v=4wVNFaFDIn8
transcript: youtube-captions
tags: [developer-tools, file-systems, linux, coding-agents, typescript, agent-harnesses]
---

# MacOS Is Making Your Mac Slow

[Theo Browne](../../cards/theo-browne.md) · video · 20260820 · 31:48 · [watch](https://www.youtube.com/watch?v=4wVNFaFDIn8)

Theo benchmarks file systems for agent-heavy development, where many git worktrees, pnpm installs and deletions of large numbers of small files happen at once. He shows that macOS's APFS is many times slower than Linux at this work. Following a friend's tip, he moved his agent work to a Linux drive formatted as XFS with a VDO/LZ4 compression layer, which gave faster worktrees and roughly 44% storage savings.

## Lessons

- [1:33](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=93s) A cached pnpm install that only links existing files took about 35s on his MacBook and consistently under 10s on a less powerful Linux box. Most of the Mac time went to postinstall scripts. Why: He ran the same install side by side on both machines with no network involved, so the gap comes from the file system, not hardware or network. #developer-tools #file-systems #linux
- [5:08](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=308s) Agentic workflows hit the file system's weak spots: cloning big directories with many small files, spreading worktrees around the machine, and copying node_modules repeatedly. Why: APFS's design tradeoffs bring no meaningful benefit for this pattern, and the slowness grows as parallel agent work increases. #coding-agents #file-systems #developer-tools
- [6:09](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=369s) In a third-party git+pnpm monorepo benchmark (by Novox), a Ryzen box on ext4 cleaned in 6s and installed in 4.5s, while an M1 Max took 31s and 44s. Why: That is about 5x slower for deletions and 10x slower for installs on the Mac. #file-systems #developer-tools #linux
- [10:13](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=613s) In the same Novox benchmark, a Linux machine throttled to 550 MHz installed at nearly the same speed as an M1 Max. The bottleneck is the file system, not the CPU. Why: Theo cites the throttled run as evidence of how much APFS overhead costs. #file-systems #developer-tools
- [10:45](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=645s) Judge a file system for agent work on four axes. Speed covers deletes, clones/worktrees, indexing and small-file handling. Features cover metadata and copy-on-write. Support covers kernel and OS compatibility. Compression covers both space saved and performance cost (*Speed / features / support / compression checklist*). Why: Theo built this list from his own day-to-day parallel agent work across machines. Small-file handling is where most file systems choke. #file-systems #coding-agents #developer-tools
- [12:16](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=736s) Don't plan on partitioning a Mac SSD with a better Linux file system. Apple's support for other file systems is too weak for that to work. Why: This was his first idea, and he found it doesn't make sense in practice. #file-systems #developer-tools
- [13:18](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=798s) File size commands can badly overstate real disk use on systems with dedup or compression. He once saw about 3,000 GB reported against only a few hundred GB actually used. Why: A file linked in four places is reported four times but stored once, so you need to measure actual block usage. #file-systems #developer-tools
- [17:25](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1045s) Putting VDO between XFS and the drive lets it pack several small chunks into one block and represent clones without duplicating data. Pairing it with LZ4 keeps the CPU cost of reads and writes low. Why: Standard 4 KB blocks waste space on small and duplicate files. LZ4 is a very lightweight compressor that still saves meaningful space. #file-systems #linux #developer-tools
- [18:28](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1108s) Rule out ZFS and Btrfs for agent dev boxes. They are built mainly for RAID and pooled storage, and they slowed down on parallel worktree creation and hard-link cleanup. ext4 is fast but has no copy-on-write, so every directory takes real space. Why: In his benchmarks, Btrfs went from about 0.6s to 2.1s when creating worktrees in parallel. ZFS took over 1s per creation and over 5s for hard-link cleanup, while XFS+VDO took under 3s. #file-systems #linux
- [19:29](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1169s) Parallel worktree creation is where APFS falls apart. One worktree took 1.26s and eight took 7.1s, while ext4 and XFS were only about 5% slower in parallel than sequentially. Why: He benchmarked this on the T3 Code repo because spinning up many agent worktrees at once is his real workload. #coding-agents #file-systems #developer-tools
- [21:02](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1262s) On XFS+VDO, a T3 Code worktree with node_modules installed took less space than a clean, uninstalled worktree on APFS: about 128 MB clean versus about 240 MB on APFS. Why: Compression and dedup at the block layer avoid physically copying modules, while ext4 ballooned to nearly 1 GB. #file-systems #developer-tools #typescript
- [22:04](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1324s) Avoid pnpm hard-link mode on macOS. On APFS it pushed install time from about 40s to about 100s. On XFS, hard links cut the delete-and-recreate benchmark from 7s to 2.85s. Why: Creating links carries heavy overhead on APFS, a problem he has discussed with the creator of Bun. On Linux file systems, hard links remove the one gap XFS had against ext4. #developer-tools #file-systems #typescript
- [23:37](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1417s) In real use on the T3 Code repo, new agent threads that clone a worktree and run pnpm install started in under 2s on Linux, versus 10-12s on the Mac. Why: Every agent thread waits on the clone and install before it can start, so the delay is felt many times a day. #coding-agents #agent-harnesses #developer-tools
- [25:38](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1538s) Space savings compound with many worktrees. With 125 worktrees, each with pnpm install run, ext4 used 75.5 GB, APFS 43 GB and XFS+VDO 24 GB, about 3x less than ext4. Overall the switch saved 44% of his storage, and plain XFS saved about 10%. Why: ext4 has no linking or file-system-level compression. Plain XFS can link but still clones the worktree files. #file-systems #coding-agents #developer-tools
- [27:42](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1662s) Format a separate data drive, apart from the OS drive, as XFS+VDO with LZ4 and run all agentic dev work there. The CPU cost of compression does not cancel out the speed gains. Why: He expected the compression overhead to erase the benefit, but in practice it flies. A terabyte of data shrank to about 360 GB of real usage. #file-systems #linux #coding-agents
- [29:14](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1754s) Devs trying to get the most out of AI coding tools should run agents on a spare home Linux machine with a good file system. They can drive it remotely via T3 Code or Claude's remote features. Why: The combined wins from moving to Linux and then changing the file system noticeably improved his daily agent workflow. #coding-agents #agent-harnesses #developer-tools
- [30:45](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1845s) Mac-only users can look at Rift by Anomaly, which virtualizes worktrees with copy-on-write so they are instant on macOS. Treat it as risky, though, because it had no commits in the last two months. Why: It avoids physically copying files until they are written to, but the project may be abandoned. #developer-tools #coding-agents #file-systems

## Quotes

- [14:51](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=891s) "APFS is garbage to the point where I barely run code agents on my Mac anymore."
- [26:09](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1569s) "you can usually just blindly follow his advice"
- [30:45](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1845s) "But until then, no hacks. I'm just going to use a better file system."
