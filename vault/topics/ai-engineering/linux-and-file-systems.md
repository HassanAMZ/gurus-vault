---
topic: linux-and-file-systems
gurus: [theo-browne]
built: 2026-11-12
---

# Linux and file systems

Working with Linux environments and file systems · [Theo Browne](../../cards/theo-browne.md)

## In short

- **The file system is often the bottleneck for agent-heavy dev work, not the CPU or the network.** On the same cached pnpm install, a MacBook took about 35s and a weaker Linux box took under 10s. A Linux machine throttled to 550 MHz still installed about as fast as an M1 Max. ([1:33](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=93s)) ([10:13](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=613s))
- **APFS breaks down under parallel worktree and small-file workloads.** Eight worktrees in parallel took 7.1s, against 1.26s for one. ext4 and XFS lost only about 5% when run in parallel. ([5:08](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=308s)) ([19:29](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1169s))
- **Put agent dev work on a separate data drive formatted XFS+VDO with LZ4, and keep the OS drive as it is.** It was fast, and it shrank 1 TB of data to about 360 GB of real usage. ([17:25](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1045s)) ([27:42](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1662s))
- **Pick a file system on four axes:** speed (deletes, clones and worktrees, indexing, small files), features (metadata, copy-on-write), support (kernel and OS), and compression (space saved versus CPU cost). ([10:45](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=645s))
- **Measure real block usage, not reported file sizes.** Dedup and compression make size commands overstate disk use, in one case 3,000 GB reported against a few hundred GB used. ([13:18](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=798s))
- **Don't assume your distro has shipped kernel fixes.** Distro maintainers are not part of the kernel security disclosure loop. ([12:46](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s))

## By guru

### Theo Browne

**File system choice for agent dev boxes (August 2026)**

- **His setup:** a dedicated non-OS drive formatted XFS+VDO with LZ4 for all agentic dev work. He expected the compression overhead to cancel out the speed gains, but it didn't. A terabyte of data dropped to about 360 GB actually used. ([27:42](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1662s)) ([17:25](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1045s))
- **Why VDO works:** sitting between XFS and the drive, VDO packs small chunks into shared blocks and stores clones without duplicating data. LZ4 keeps the CPU cost low. Standard 4 KB blocks waste space on small and duplicate files. ([17:25](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1045s))
- **Rule out ZFS and Btrfs for this use.** They are built for RAID and pooled storage, and they slowed down in his tests:
  - Btrfs went from 0.6s to 2.1s when creating worktrees in parallel.
  - ZFS took over 1s per worktree and over 5s for hard-link cleanup.
  - ext4 is fast but has no copy-on-write, so every directory takes real space. ([18:28](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1108s))
- **Use pnpm hard links on Linux, never on macOS.**
  - On APFS, hard-link mode raised install time from about 40s to about 100s.
  - On XFS, it cut delete-and-recreate from 7s to 2.85s. That closed XFS's one gap against ext4. ([22:04](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1324s))
- **Space savings grow with worktree count.** With 125 installed worktrees: ext4 used 75.5 GB, APFS 43 GB, XFS+VDO 24 GB. Overall he saved 44% of storage, versus about 10% for plain XFS. ([25:38](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1538s)) ([21:02](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1262s))
- **Mac-only options are limited.** His first idea, partitioning the Mac SSD with a Linux file system, fails because macOS support for other file systems is weak. Rift by Anomaly gives instant copy-on-write worktrees on macOS, but it is risky because it had no commits in two months. ([12:16](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=736s)) ([30:45](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1845s))
- **Measure disk use at the block level.** A file linked in four places is reported four times but stored once. ([13:18](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=798s))

**Kernel security (May 2026)**

- **Kernel fixes can sit unshipped in your distro.** Disclosure goes only to kernel security engineers. Maintainers of Ubuntu, Arch and other distros are just told to keep updating the kernel. ([12:46](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s))

**Changes of mind:** none across dates. Within the August 2026 video he reversed two starting assumptions:

- He gave up on partitioning the Mac SSD. ([12:16](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=736s))
- He found LZ4 compression did not erase the speed gains. ([27:42](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1662s))

## Cases

- **Novox git+pnpm monorepo benchmark:** a Ryzen on ext4 cleaned in 6s and installed in 4.5s. An M1 Max took 31s and 44s, about 5x slower on deletes and 10x on installs. ([6:09](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=369s))
- **Throttled Linux box:** at 550 MHz it installed at nearly M1 Max speed, which shows the cost of APFS overhead. ([10:13](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=613s))
- **Cached pnpm install with no network:** about 35s on a MacBook (mostly postinstall scripts) versus under 10s on a weaker Linux box. ([1:33](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=93s))
- **T3 Code parallel worktrees:** on APFS, 1 worktree took 1.26s and 8 took 7.1s. ext4 and XFS were about 5% slower in parallel than sequentially. ([19:29](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1169s))
- **Single installed worktree size:** XFS+VDO with node_modules used about 128 MB. A clean APFS worktree used about 240 MB, and ext4 used nearly 1 GB. ([21:02](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1262s))
- **125 worktrees:** ext4 75.5 GB, APFS 43 GB, XFS+VDO 24 GB. ([25:38](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1538s))
- **pnpm hard links:** on APFS, 40s became about 100s. On XFS, 7s became 2.85s. ([22:04](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=1324s))
- **Misleading size reports:** about 3,000 GB reported versus a few hundred GB used on dedup storage. ([13:18](../../videos/theo-browne/4wVNFaFDIn8.md) [▶](https://www.youtube.com/watch?v=4wVNFaFDIn8&t=798s))
