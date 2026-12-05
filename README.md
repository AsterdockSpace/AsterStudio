<p align="right">English | <a href="README-cn.md">简体中文</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/web/public/brand/asterdock-light.png">
    <img src="apps/web/public/brand/asterdock-dark.png" alt="ASTERDOCK" width="340">
  </picture>
</p>

<h1 align="center">AsterStudio</h1>

<p align="center"><b>Let machines learn to work in space, so people can reach deeper into it.</b></p>

<p align="center">
  ASTERDOCK SPACE open-source program · simulation, control and training for embodied-AI space robots<br>
  <a href="https://github.com/AsterdockSpace/AsterStudio">AsterStudio</a> for training, evaluation and mission operations ·
  <a href="https://github.com/AsterdockSpace/AsterLab">AsterLab</a> for simulation, layered control and data
</p>

![The second-generation arm holding up a sign in orbit](apps/web/public/shots/orbit-billboard.jpg)

Embodied AI in space is a **dark forest** today, every team hidden from the rest. Industrial-grade space simulators are closed and export-controlled, open flight middleware is a poor fit for policy training, and each team spends months rebuilding the same environment, with results no one else can see or compare.

Closed tools are not a moat; models that keep improving, and the speed to iterate on them, are. Instead of everyone reinventing the wheel in the dark, **we are lighting the first fire**.

## One engine, one platform

![System architecture](docs/images/architecture.svg)

**AsterLab** folds spacecraft import, data synthesis, training, evaluation and operations into five command-line contracts, the same for people and AI agents. **AsterStudio** reads only its versioned outputs and joins those steps into a flywheel you can watch.

---

## Every move, in view

![Replay: joint-torque rings, docking corridor and end-effector camera](apps/web/public/shots/view-closeup.jpg)

The 3D digital twin, the end-effector camera and the per-frame readouts share one timeline. A ring on each joint changes with its torque; a docking corridor stands over the target anchor, with approach angle and off-axis distance marked live.

| | |
| :-: | :-: |
| ![The moment of support handover](apps/web/public/shots/view-transfer.jpg) | ![3D six-layer architecture page](apps/web/public/shots/studio-architecture.jpg) |
| Support handover: clamp, confirm load, release, every step on screen | Six layer plates float over a real run, that moment's data flowing between them |

## In orbit, and on the Moon

![Docking on the surface of Landsat 8, at the terminator](apps/web/public/shots/orbit-sunrise.jpg)

Multibody dynamics on a free-floating base, the extreme light contrast at the terminator, one-sixth gravity on the Moon: the same arm and the same control, only the environment changes. For the simulation engine itself, see [AsterLab](https://github.com/AsterdockSpace/AsterLab).

## Walk it through on the ground first

![Mission operations: a rehearsed script and the ghost arm](apps/web/public/shots/mission-preview.jpg)

Seven-axis inverse kinematics picks the lowest-cost posture; a collision-free path brings the active end to 80 mm short of the target, and it docks in a straight line along the axis. Every script bound for orbit is rehearsed on the ground first and checked against limits on minimum clearance, base disturbance, power and sun angle; **only a pass can be signed off**. The ghost arm lays the rehearsed poses over the measured ones.

<p align="center"><img src="docs/images/sim-stage.gif" alt="Dock, lock, hand over support" width="720"></p>

## Any spacecraft is a scene

![Mission operations on the surface of Landsat 8](apps/web/public/shots/mission-landsat.jpg)

Import an external STEP or GLB model and it becomes a scene: anchors are laid out automatically and every docking corridor is checked. Replay, mission operations and teleoperation work on it straight away. Commanding across latency and coverage gaps, the ground view always shows how far it lags the spacecraft.

## Data comes from operation

| | |
| :-: | :-: |
| ![Teleoperation and recording with a 6D mouse](apps/web/public/shots/studio-teleop.jpg) | ![Anchor calibration on an off-spec test bench](apps/web/public/shots/studio-calibration.jpg) |
| A 6D space mouse, keyboard or on-screen 3D handle drives the active end; one click records a demonstration | A bench whose anchors are off the drawings: walk it once by hand and solve for where they really are |

The browser reads the six-axis space mouse directly, and every input still passes the safety checks. Recorded demonstrations are validated and split together with episodes the planner generates in batches, then exported as a LeRobot dataset.

---

## Neural networks inside a safety envelope

Meter-scale transfers go to deterministic geometric planning; contact alignment over the **last 120 millimeters** goes to a policy that fuses vision, depth and force. Both answer to the same safety envelope.

![Six-layer control stack and the 120 mm capture funnel](docs/images/fig-layered-control.png)

<p align="center"><sub>The six layers with their rates and guarantees, beside the 120 mm vision–force capture funnel where L2 takes over.</sub></p>

Three rules do not bend: the neural network has no path around L1; the only anchored end is never released, whatever happens; an emergency stop brakes and holds, it does not let go.

The training console shows how each model trains and how well it does, trial by trial:

| | |
| :-: | :-: |
| ![Training monitor](apps/web/public/shots/studio-training.jpg) | ![Per-seed closed-loop evaluation](apps/web/public/shots/studio-evaluation.jpg) |
| Training curves and diagnostics | A seed matrix, one cell per trial, failures colored by mode |
| ![Hard cases and failure pool](apps/web/public/shots/studio-failure-pool.jpg) | ![Failure mining](apps/web/public/shots/studio-mining.jpg) |
| Layouts the models fail on in common | Failed attempts fed back as corrective demonstrations |

![AsterWorm 0.0.3 unassisted closed-loop success rate](docs/images/fig-benchmark.png)

<p align="center"><sub>Unassisted closed-loop success rate by layout category and overall, best formal evaluation per model. Whiskers: 95% confidence intervals; dashed line: the 75% stage gate.</sub></p>

AsterWorm 0.0.3 is an internal milestone: four models, 200 trials in each of three unseen layout categories, docking assist off. All results are from simulation. The vertical-wall category has a known layout flaw and reads high; it will be re-run once fixed.

---

## Why we do it this way

![Goals, approach and ecosystem](docs/images/philosophy.svg)

Open tools, open evaluation, open failures. We are not after stars on a repository but a shared benchmark: anyone can import their own spacecraft, test their policy against the same yardstick, and turn failure cases into training data for everyone.

**Space is vast, and we are not going alone.** Import your thorniest spacecraft configuration and send us your most exacting engineering critique: <contact@asterdock.com>

---

## Install and run locally

This repository currently holds the website (`apps/web`), fully static with no backend. Platform pages open in stages; the screenshots above come from an internal build with a Chinese interface.

**Requirements**: Node.js 22 or newer, and pnpm (if you don't have it, `corepack enable` or `npm install -g pnpm`).

**Run it locally**

```bash
git clone https://github.com/AsterdockSpace/AsterStudio.git
cd AsterStudio/apps/web
pnpm install
pnpm dev          # open http://localhost:5190; edits show up at once
```

The page follows the browser's language, Chinese or English. Switch from the top bar, or add `?lang=zh` or `?lang=en` to the address.

**Build and deploy**

```bash
pnpm build        # type-checks, then writes apps/web/dist
pnpm preview      # previews the build at http://localhost:5191
```

`dist/` is a set of static files; put it on any static host, such as Nginx, object storage or GitHub Pages. If the site is not served from the domain root, pass the sub-path as `BASE` when building, for example `BASE=/AsterStudio/ pnpm build`.

**To run simulation and control**, go to [AsterLab](https://github.com/AsterdockSpace/AsterLab): installation, startup and the command line are in its [README](https://github.com/AsterdockSpace/AsterLab#install-and-run-locally), and the interface is covered by the [operator manual](https://github.com/AsterdockSpace/AsterLab/blob/main/docs/操作手册.md) (in Chinese).

---

<sub>

Code is open source under [Apache-2.0](LICENSE); brand marks, images and video are not covered, and their sources are listed in [SOURCES.md](apps/web/public/SOURCES.md). © 2026 Asterdock Space (星坞空间（北京）科技有限公司)

</sub>
