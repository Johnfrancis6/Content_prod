"""S04 · brick one: the light (3:36–4:55)."""
from lib import *

# --- B04.01 KEY MECHANISM: drop → flat → flash = light
b = B("B04.01")
cst, cel, csh = card("BRICK ONE: THE LIGHT", b.s - 1.45, b.s - .12)
hit1, hit2 = b(2, "hit"), b(2, "hit", n=2)
B0401 = {"block": "B04.01", "tempo": "calm",
  "st": [st("w", "bobshop"), cst, st("h", "chamber"), st("d", "chamber"), st("s", "burst", NAVY), st("g", "chamber")],
  "cast": [C(BOB, 520, 985, 1.0, "bob", st="w", expr=[["B-3", "happy"], [b(1, "shrink"), "surprised"]], mv=[[b(1, "shrink"), 0, 0, 0, 1], [b(1, "shrink") + .4, 0, 0, 0, .28], [b(1, "inside", -.25), 0, 0, 0, .28], [b(1, "inside"), 300, -470, 180, .24], [b(1, "inside", .15), 640, -250, 340, .1]], until=b(1, "inside", .15)),
           C(BOB, 470, 1000, .8, "in", st="g", turn=.7, look=.9, expr=[["B-3", "surprised"], [b(3, "light"), "happy"]], fx=[[b(3, "glows"), "exclaim", 1.0]], rest="wide", beats=[[b(3, "That"), "present", 1.0]], mv=hop(b(3, "glows")))],
  "el": [cel, N("machine", 1200, 880, "w", w=1050, text="", val=[["B", 1], ["B>", 1]]),
         N("nozzle", 760, 200, "h"), N("tin", 760, 240, "h", at=b(1, "drop", -.5), size=.55, val=[["B", 0], ["B>", 0]], mv=[[b(1, "drop", -.5), 0, 0, 0, .3], [b(1, "drop"), 0, 330, 0, 1], [b(1, "hair", .3), 0, 400, 0, 1]]),
         E("path", 1220, 540, b(1, "thinner"), "h", d="M-60 -700 Q60 -200 -20 200 Q-60 500 40 800", size=250, color="#161616", anim="draw", dur=.35), E("path", 1220, 540, b(1, "thinner"), "h", d="M-60 -700 Q60 -200 -20 200 Q-60 500 40 800", size=226, color="#6b4327", anim="draw", dur=.35),
         E("fig", 1220, 560, b(1, "hair"), "h", text="a hair", size=130, color="#fff8e6"), E("fig", 480, 640, b(1, "tin", .1), "h", text="tin", size=120, color="#d5dbe3"),
         N("gun", 270, 560, "d", text="LASER", mv=[[hit1, 0, 0], [hit1 + .07, -34, 0], [hit1 + .3, 0, 0], [hit2, 0, 0], [hit2 + .07, -34, 0], [hit2 + .3, 0, 0]]),
         N("laser", 390, 560, "d", to=[600, 0], w=70, val=[[hit1 - .02, 0], [hit1 + .04, 1], [hit1 + .22, 1], [hit1 + .3, 0], [hit2 - .02, 0], [hit2 + .04, 1.6], [hit2 + .34, 1.6], [hit2 + .45, 0]]),
         N("tin", 1060, 560, "d", size=1.15, val=[[hit1 + .03, 0], [b(2, "goes"), .12], [b(2, "flat", .12), 1], [hit2 + .05, 1], [b(2, "explodes"), 1.05], [b(2, "explodes") + .22, 2]], mv=[[hit1 + .03, 0, 0], [b(2, "flat", .12), 26, 0]]),
         E("fig", 560, 900, hit1, "d", text="1", size=190, color="#ff8a95", until=hit2 - .1), E("fig", 1420, 880, b(2, "pancake"), "d", text="flat", size=150, color="#fff8e6", until=hit2 - .1), E("fig", 560, 900, hit2, "d", text="2", size=190, color="#ff8a95"),
         N("sun7", 470, 540, "s"), N("heat", 830, 960, "s", h=760, val=[["B", .026], ["B>", .026]], fill="#ff9f1c"), N("tin", 1420, 540, "s", size=.62, val=[["B", 2], ["B>", 2]]),
         N("heat", 1130, 960, "s", h=760, val=[[b(2, "nearly"), .026], [b(2, "hotter", .1), 1]], fill="#ff5a4d"), E("fig", 1540, 940, b(2, "times"), "s", text="≈ 40 × hotter", size=92),
         N("tin", 1150, 520, "g", size=1.1, val=[["B", 1], [b(3, "glows"), 1], [b(3, "glows") + .1, 2], [b(3, "light", .9), 2]]), E("fig", 1150, 950, b(3, "light"), "g", text="THE LIGHT", size=150, color="#ffd23f")],
  "ov": [],
  "sx": [[b(1, "shrink"), "SLIDE", .5, .6], [b(1, "inside"), "GULP", .5], [b(1, "drop"), "DRIP", .7], [hit1, "SWITCH", .8, .4], [b(2, "flat"), "STAMP", .4], [hit2, "SWITCH", .9, .4], [b(2, "explodes"), "FIREW", .7, 1.2], [b(3, "glows"), "FIREW", .5, 1.0]],
  "shots": [csh, S(b.s - .1, "w", [960, 600], "Bob shrinks and jumps in", 1.05), S(b(1, "Here", -.1), "h", [980, 560], "a drop, thinner than a hair", 1.0, push=.06), S(b(2, "First", -.12), "d", [960, 560], "hit 1: flat", 1.05, push=.06),
            S(b(2, "Second", -.1), "d", [980, 560], "hit 2: flash", 1.12, shake=b(2, "explodes")), S(b(2, "nearly", -.12), "s", [960, 560], "the Sun is the small one", 1.0), S(b(3, "And", -.15), "g", [900, 580], "that glow is the light", 1.05, push=.1)]}
BLOCKS = [B0401]
