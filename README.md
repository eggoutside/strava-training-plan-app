# grok vs. opus: acl recovery training plan

a little experiment: i gave grok 4.5 and claude opus 4.8 the same prompt (build me an adaptive acl-recovery training app based on my injury, surgery details, future goals, and strava history) and compared the output of the two models.

each one makes a month of workouts, lets you log how each session felt, and adapts the rest of the plan: more load when things feel good, a deload when the knee is grumpy, and work tailored to each side until both legs feel even.

- `grok/`: made by grok
- `opus/`: made by claude opus

this project is sponsored by cursor. i go over the results [on tiktok](https://www.tiktok.com/@eggintech/video/7662920000893635853).

## run it

to try it yourself, clone the repo and then open either `index.html` in a browser or serve it locally:

```sh
git clone https://github.com/eggoutside/strava-training-plan-app.git
cd strava-training-plan-app
python3 -m http.server 8791
# then visit localhost:8791/grok/ or localhost:8791/opus/
```

## make it your own

to customize the plan around your recovery and goals, copy the example profile and fill in your own injury and surgery details, future goals, training history, etc.:

```sh
cp profile.example.js profile.js
```

`profile.js` is gitignored, so your details stay local. without it, the apps run on the example profile.

## disclaimer

this app just suggests a training plan. for real medical advice, talk to your surgeon or physical therapist.
