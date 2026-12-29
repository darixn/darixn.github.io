---
title: It's a Skill Issue
date: 2026-12-28
tags: AI, AI Skills, Security
reading_time: 8 min read
excerpt: Everybody can build an AI skill now. Here's how one goes wrong, how to build a good one, and what to check before you share it.
---

![Orange cat paw on a laptop keyboard](https://images.unsplash.com/photo-1537607854911-63c8e1d87d69?q=80&w=1600&h=900&auto=format&fit=crop)
*Jeff, logging in. Photo by [Aleksandar Cvetanovic](https://unsplash.com/photos/cat-holding-laptop-computer-keyboard-vyxiMeghn1k) on Unsplash.*

I spent the majority of this year writing checks for AI skills. People at work build them and want them in our marketplace so other people can use them, and the checks are there to make sure they're safe first.

A skill is a folder. There's a file of instructions in it that tells an AI how to do some job, and sometimes there are scripts in there too. You install it, and the AI follows those instructions using whatever access you already have. You don't have to be a developer to make one. You can write it in plain English, or you can ask AI to write it for you, and a lot of people do.

I want people building these. Whoever does the job knows what's slow about it, and they don't have to put in a ticket and wait on IT to fix it anymore.

The issue with letting everybody create a skill is a skill issue.

I mean that nicely. These are folks just like us, and nobody had AI skills before the last four years. I've had to live and breathe it in my role, so I know what safeguarding looks like. If AI isn't your job, I don't know when anybody would've sat you down and told you.

## Jeff hates logging in

Jeff's a freelance designer, and he's sick of typing his password into Figma. He asks AI to automate it, and AI writes him an AppleScript.

```
tell application "System Events"
    keystroke "jeff@example.com"
    keystroke tab
    keystroke "Summer2026!"
    keystroke return
end tell
```

He opens the login page, runs that, and it types everything in for him. The first time he tries it his Mac stops him, because apps aren't allowed to type for you unless you say so. He goes into the Accessibility settings and says so. He runs it again, and he's in.

Jeff's thrilled. He turns it into a skill so he can tell his AI "log me into Figma" and go get coffee. Then he sends it to a couple of designers he knows, because they're sick of it too.

If you work in IT you've been uncomfortable since the second keystroke.

His password is in a text file, and he just sent that file to people. They don't have to be up to anything. They only have to open it to put their own password in, and there's his. If he uses that password anywhere else, it's out for those too. If one of those is his email, whoever has it can go reset the rest.

His clients' work is in that Figma account, and it isn't his to leak.

Two-factor would've stopped the script, because it can't type a code it doesn't have. So Jeff either never turned it on, or he turned it off to get this working. And whatever app he ran that script from can still control his computer next month, when he's forgotten about all of this.

Nothing told him. He asked for a thing, he got it, and it works every morning.

I've been there. I pushed a local admin policy in Intune before I confirmed my AD group was actually in the config. The policy looked fine and it went through, and I locked myself right out. At least I found out, because I couldn't get in. Jeff can get in fine. So can everybody else.

![Keys left hanging in the lock of a blue wooden door](https://images.unsplash.com/photo-1681833375133-3cf8a514d6b3?q=80&w=1600&h=900&auto=format&fit=crop)
*Jeff's Figma account. Photo by [Katja Ano](https://unsplash.com/photos/a-close-up-of-a-door-with-a-bunch-of-keys-on-it-vFfF9lt3yJ8) on Unsplash.*

## Not everything should be a skill

What bugs me about Jeff's skill is that it was already solved. A password manager would've filled in that login and he'd never have seen a script. He didn't know to ask for that, and AI didn't bring it up. It answered the question he asked.

So before you build one, ask what the job really is.

Skills are good for the stuff you explain over and over. How you name things, what order you do it in, what a finished one looks like. If you've ever pasted the same three paragraphs into AI every Monday, that's a skill.

Logging in isn't that. Anything that needs a password, a key or somebody else's private information to work should make you stop and go ask somebody. There's usually a better way to do it, and it's usually not in a folder.

## Let's build Jeff a good one

Jeff sends finished files to clients. Say he keeps forgetting something, like the export sizes, or he leaves "final_v2_REAL" in a file name. That's a great skill.

Make a folder called client-handoff, and put one file in it called SKILL.md.

```
---
name: client-handoff
description: Checks a folder of exported design files before
  they go to a client. Use when the user says they're ready
  to send files or asks for a handoff check.
---

# Client handoff

1. List every file in the folder the user gives you.
2. Flag any name with "final", "copy" or a version number.
3. Check that each image has a 1x and a 2x export.
4. Show the user a list of what to fix.

Do not rename, move, delete or send anything.
Only look in the folder the user gave you.
If something is missing or unclear, ask.
```

That's the whole thing. There's no script and no password, and Jeff's friends could use it without learning anything about Jeff.

The description matters more than you'd think, because it's what the AI reads to decide whether to use the skill at all. [Anthropic's docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) say to put in what it does and when to use it. If yours never kicks in, or it kicks in when you didn't want it, look there first.

The steps are written so you could hand them to a person. If a new hire couldn't follow it, AI's going to guess at the parts you left out.

The last three lines are the ones people forget. You told it what to do, so tell it what not to do. I'd put those in every skill you make. They're instructions and not a lock, though, so don't give a skill access to something and count on a sentence to protect it.

## If AI writes it for you

That's fine. Read it before you use it.

AI told me once that there was a firewall settings page in my network's admin dashboard. I went searching for it, and there isn't one, and there never was. It's done that to me many times, and it always sounds sure. If a coworker says "I think it's under Advanced?" you know to double check. AI doesn't give you the question mark.

![Yellow dead end sign on a dark blue wall](https://images.unsplash.com/photo-1561931153-1c178973c0eb?q=80&w=1600&h=1067&auto=format&fit=crop)
*The firewall settings page. Photo by [Donald Giannatti](https://unsplash.com/photos/dead-end-signage-xI8cWGzAN5U) on Unsplash.*

Now imagine that's step three in your skill. It isn't only you looking for a page that doesn't exist. It's everybody you shared it with.

So run it on something fake first. Jeff can make a folder with three bad files in it and see if it catches all three. Then he can give it a clean folder and see if it leaves it alone. If it did something you didn't ask for, fix the instructions and run it again.

If there's a script in there and you can't tell what it does, ask AI to explain it to you line by line. If you still can't tell, get somebody who can before you share it.

## Before you share it

This is what I'd check, and you can do it in Terminal on your own skill before anybody else sees it. Anthropic has [a longer checklist](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise) if you want to go further. Let's run it on Jeff's first skill, the bad one.

Step one, see what's in the folder.

```
find my-skill/ -type f
```

You'll get a list of every file. Jeff's has the instructions and a script. If there's anything in there you didn't mean to share, like a real client file you were testing with, take it out.

Step two, look for passwords and keys.

```
grep -rniE 'api[_-]?key|token|secret|password|keystroke' my-skill/
```

There's Jeff's, on the line after the tab.

I had to add keystroke to that to catch him. Nothing in his script says "this is a password," it just types it, so if you only search for the word password you'd get nothing back and feel good about it. If you find a real one and you've already shared it, change the password. Deleting the line doesn't help when other people have a copy.

Step three, look for anything that goes out to the internet.

```
grep -rnE 'https?://|curl|wget|fetch\(|requests\.|urllib' my-skill/
```

Jeff's comes back empty, which is fine. If yours doesn't, that's not automatically bad. Know where it's going and what it's sending.

Step four, read the instructions one more time, like somebody else wrote them. If you're the one reviewing, this is where you look for anything that tells the AI to ignore its rules, or hide something from the person using it, or open files that have nothing to do with the job. It's plain English, so no search is going to catch every version of it.

Also, if you change it later, somebody should look at it again. The one they approved isn't the one you're sharing anymore.

I know that's a lot of steps for a little folder. But in January, researchers put out [a paper](https://arxiv.org/abs/2601.10338) where they scanned 31,132 skills from two public marketplaces, and about 26% had at least one vulnerability. About 5% had something that looked like it was put there on purpose. It's a preprint and the scanner gets some of them wrong. There's a lot of room between 5 and 26, and my guess is most of it is people who meant well.

## If you're the one saying yes or no

Jeff had a problem and he fixed it. I'd start there.

People don't bypass security because they're malicious, they bypass it because we got in their way. If all Jeff hears is "you can't do that," he still doesn't want to type his password, and he's still got a skill that works. If I set him up with a password manager and help him build the handoff one, he gets what he wanted, and he'll probably show me the next thing he makes.

I'd tell him about the lockout while we were at it. I don't want anybody walking away from IT feeling dumb.

I think most companies are getting AI security wrong because they aren't embracing the technology. If you block skills, people build them at home where you can't help them. If you turn them on for everybody and wish them luck, you get Jeff's first one. Somebody has to sit down and show people how to make the second one.

A coworker could tell me it'd be easier to just not let everybody build these. It would be. But they're going to anyway, and I'd rather take the time to show them than get fucked on Tuesday.
