# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyvercc/copal/releases/latest) | Yes |
| Anything older | No |

Copal is installed by hand, so it does not update itself: get the [latest release](https://github.com/eyvercc/copal/releases/latest) before you report. That includes anything still called Keepit.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyvercc/copal/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say which version you used, the steps to repeat it and what someone could get from it. Leave out your cookies and anything from a private account.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- A web page that makes Copal ask for an address of your internal network, such as your router.
- A web page or a file name that writes outside `Downloads/Copal/`, or saves something that is not media, such as a program.
- Code that runs in the panel, in the saved items or in the engine because of what a page carries.
- Another extension or a web page that talks to the video engine.
- Your session on a site, or what you save, reaching anyone else.
- The installer of the engine running something it should not.

## What doesn't

- What Copal can read. It needs access to every page to list its media; the README explains [each permission](README.md#building-from-source).
- A site that changed and no longer downloads. That is a [normal bug](https://github.com/eyvercc/copal/issues/new).
- A flaw in [yt-dlp](https://github.com/yt-dlp/yt-dlp/security) or [ffmpeg](https://ffmpeg.org/security.html) themselves. Report it to them; if Copal makes it worse, report it here too.
- A computer that is already under someone else's control.
