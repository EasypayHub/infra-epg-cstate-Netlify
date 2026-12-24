# cState Site v5.5

This is the default cState status page website directory/folder.

* Example site repository link (you are here): https://github.com/cstate/example
* Main cState source code repository: https://github.com/cstate/cstate

## Publishing interventions

Create and update incidents in the CMS. The start date is the intervention
start time; enter an explicit time zone. Set the severity to `notice`,
`disrupted`, or `down`. When an intervention is finished, set `resolved` to
true and provide `resolvedWhen` so cState can calculate its duration and
display it in History. Do not mark an intervention resolved without an end
time.

The site is static: a future start date is labelled Scheduled at build time.
The label changes on a subsequent build after the start time, not automatically
at the scheduled time. Older informational announcements marked
`legacyArchive: true` remain in History without an invented end time.

## Are you updating? Use these commands

Download your site with all the directories. `git clone --recursive <your repo link goes here>`

Update the cState theme submodule. `git submodule foreach git pull origin master`

In the parent directory, type `hugo serve`. Check to see if everything is working.

Then do `git add -A; git commit -m "Update cState"; git push origin <branch, probably main or master>`. Your status page is now updated and uploaded.


## For maintainers (probably not for you)

Maintainers need to update both cstate/cstate and cstate/example for each new version.

Download this repo with all the directories. `git clone --recursive -b master https://github.com/cstate/example.git`

Add your changes from cstate/cstate's exampleSite folder.

Update the cState theme submodule. `git submodule foreach git pull origin master`

Then push `git add -A; git commit -m "Update cState vX.X.X"; git push origin master`.

## License

MIT © Mantas Vilčinskas
