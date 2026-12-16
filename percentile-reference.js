// Generated from seeded game lives; no real-world percentile tables.
// See calibration.reproduce below. Ages contain current same-age peer ratings;
// top-level stat and height moments describe age 18.
export const PERCENTILE_REFERENCE = {
  "calibration": {
    "samplesPerSex": 2000,
    "seedStart": 200001,
    "survivors": {
      "male": 1968,
      "female": 1971
    },
    "cryLevel": 3,
    "cryThroughAge": 1,
    "focus": {
      "work": 2,
      "social": 2,
      "family": 2,
      "self": 2,
      "sports": 0,
      "extracurricular": 0
    },
    "toddlerFocus": {
      "work": 2,
      "social": 2,
      "family": 2,
      "self": 2,
      "creative": 2
    },
    "choices": "uniform, independent seeded draws",
    "focusPolicy": "core two-point targets with optional school activities unenrolled and both sports and extracurricular inactivity penalties active; fitted to birth-condition budgets and active condition/event caps, stacked capacity changes and required minima; spare points left unused",
    "heightUnit": "inches",
    "conditionedOn": "alive at the observed age",
    "observationsByAge": [
      4000,
      3980,
      3979,
      3977,
      3974,
      3972,
      3969,
      3967,
      3965,
      3962,
      3958,
      3954,
      3954,
      3952,
      3948,
      3945,
      3944,
      3941,
      3939
    ],
    "birthVariation": {
      "skill": 0.8,
      "health": 0.8,
      "stability": 0.8,
      "appearance": 0.8,
      "inheritedAppearance": 1
    },
    "choiceStatMultiplier": 6,
    "cryBalance": {
      "neutralLevel": 3,
      "playerStep": 0.1,
      "parentStep": 0.1
    },
    "skillVariation": {
      "proportional": 0.1
    },
    "development": {
      "innateScale": 0.3
    },
    "reproduce": "node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001"
  },
  "stats": {
    "intelligence": {
      "mean": 5,
      "observedMean": 4.599122,
      "sd": 1.227786,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.013243,
          "sd": 1.20334
        },
        {
          "mean": 5,
          "observedMean": 5.037804,
          "sd": 1.20228
        },
        {
          "mean": 5,
          "observedMean": 5.061857,
          "sd": 1.203021
        },
        {
          "mean": 5,
          "observedMean": 5.081524,
          "sd": 1.203285
        },
        {
          "mean": 5,
          "observedMean": 5.092219,
          "sd": 1.200971
        },
        {
          "mean": 5,
          "observedMean": 5.099358,
          "sd": 1.201418
        },
        {
          "mean": 5,
          "observedMean": 5.061252,
          "sd": 1.200227
        },
        {
          "mean": 5,
          "observedMean": 5.02789,
          "sd": 1.201758
        },
        {
          "mean": 5,
          "observedMean": 4.99605,
          "sd": 1.199957
        },
        {
          "mean": 5,
          "observedMean": 4.959243,
          "sd": 1.203131
        },
        {
          "mean": 5,
          "observedMean": 4.926064,
          "sd": 1.202396
        },
        {
          "mean": 5,
          "observedMean": 4.893649,
          "sd": 1.201783
        },
        {
          "mean": 5,
          "observedMean": 4.855784,
          "sd": 1.205943
        },
        {
          "mean": 5,
          "observedMean": 4.821182,
          "sd": 1.210324
        },
        {
          "mean": 5,
          "observedMean": 4.773858,
          "sd": 1.211775
        },
        {
          "mean": 5,
          "observedMean": 4.736015,
          "sd": 1.217988
        },
        {
          "mean": 5,
          "observedMean": 4.689597,
          "sd": 1.218437
        },
        {
          "mean": 5,
          "observedMean": 4.645019,
          "sd": 1.222898
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.961886,
      "sd": 1.215348,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.025425,
          "sd": 1.223054
        },
        {
          "mean": 5,
          "observedMean": 5.032374,
          "sd": 1.223048
        },
        {
          "mean": 5,
          "observedMean": 5.038422,
          "sd": 1.224538
        },
        {
          "mean": 5,
          "observedMean": 5.033239,
          "sd": 1.225596
        },
        {
          "mean": 5,
          "observedMean": 5.029814,
          "sd": 1.228841
        },
        {
          "mean": 5,
          "observedMean": 5.030916,
          "sd": 1.232114
        },
        {
          "mean": 5,
          "observedMean": 4.943117,
          "sd": 1.229753
        },
        {
          "mean": 5,
          "observedMean": 4.859922,
          "sd": 1.227655
        },
        {
          "mean": 5,
          "observedMean": 4.777135,
          "sd": 1.224587
        },
        {
          "mean": 5,
          "observedMean": 4.691444,
          "sd": 1.223498
        },
        {
          "mean": 5,
          "observedMean": 4.606081,
          "sd": 1.222937
        },
        {
          "mean": 5,
          "observedMean": 4.525134,
          "sd": 1.221484
        },
        {
          "mean": 5,
          "observedMean": 4.441758,
          "sd": 1.221457
        },
        {
          "mean": 5,
          "observedMean": 4.360762,
          "sd": 1.220453
        },
        {
          "mean": 5,
          "observedMean": 4.280811,
          "sd": 1.219418
        },
        {
          "mean": 5,
          "observedMean": 4.198639,
          "sd": 1.219149
        },
        {
          "mean": 5,
          "observedMean": 4.118595,
          "sd": 1.218459
        },
        {
          "mean": 5,
          "observedMean": 4.037782,
          "sd": 1.216226
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.981472,
      "sd": 1.171177,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.010893,
          "sd": 1.176351
        },
        {
          "mean": 5,
          "observedMean": 5.012495,
          "sd": 1.176796
        },
        {
          "mean": 5,
          "observedMean": 5.012797,
          "sd": 1.176789
        },
        {
          "mean": 5,
          "observedMean": 5.010025,
          "sd": 1.176491
        },
        {
          "mean": 5,
          "observedMean": 5.007315,
          "sd": 1.176451
        },
        {
          "mean": 5,
          "observedMean": 5.002684,
          "sd": 1.174743
        },
        {
          "mean": 5,
          "observedMean": 4.999421,
          "sd": 1.174776
        },
        {
          "mean": 5,
          "observedMean": 4.995271,
          "sd": 1.175365
        },
        {
          "mean": 5,
          "observedMean": 4.991448,
          "sd": 1.175219
        },
        {
          "mean": 5,
          "observedMean": 4.986643,
          "sd": 1.174781
        },
        {
          "mean": 5,
          "observedMean": 4.982703,
          "sd": 1.173823
        },
        {
          "mean": 5,
          "observedMean": 4.978809,
          "sd": 1.173156
        },
        {
          "mean": 5,
          "observedMean": 4.97411,
          "sd": 1.173085
        },
        {
          "mean": 5,
          "observedMean": 4.969372,
          "sd": 1.173039
        },
        {
          "mean": 5,
          "observedMean": 4.971809,
          "sd": 1.173665
        },
        {
          "mean": 5,
          "observedMean": 4.973782,
          "sd": 1.172371
        },
        {
          "mean": 5,
          "observedMean": 4.975287,
          "sd": 1.172101
        },
        {
          "mean": 5,
          "observedMean": 4.978556,
          "sd": 1.172026
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.373872,
      "sd": 1.316189,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.03477,
          "sd": 1.221236
        },
        {
          "mean": 5,
          "observedMean": 5.048545,
          "sd": 1.220855
        },
        {
          "mean": 5,
          "observedMean": 5.064876,
          "sd": 1.219508
        },
        {
          "mean": 5,
          "observedMean": 5.078353,
          "sd": 1.221848
        },
        {
          "mean": 5,
          "observedMean": 5.081553,
          "sd": 1.228653
        },
        {
          "mean": 5,
          "observedMean": 5.077956,
          "sd": 1.231401
        },
        {
          "mean": 5,
          "observedMean": 5.024974,
          "sd": 1.233762
        },
        {
          "mean": 5,
          "observedMean": 4.969161,
          "sd": 1.237757
        },
        {
          "mean": 5,
          "observedMean": 4.912598,
          "sd": 1.241079
        },
        {
          "mean": 5,
          "observedMean": 4.860353,
          "sd": 1.246039
        },
        {
          "mean": 5,
          "observedMean": 4.80329,
          "sd": 1.250862
        },
        {
          "mean": 5,
          "observedMean": 4.738389,
          "sd": 1.253285
        },
        {
          "mean": 5,
          "observedMean": 4.687003,
          "sd": 1.257411
        },
        {
          "mean": 5,
          "observedMean": 4.637103,
          "sd": 1.258841
        },
        {
          "mean": 5,
          "observedMean": 4.564192,
          "sd": 1.280216
        },
        {
          "mean": 5,
          "observedMean": 4.517701,
          "sd": 1.283869
        },
        {
          "mean": 5,
          "observedMean": 4.469648,
          "sd": 1.291076
        },
        {
          "mean": 5,
          "observedMean": 4.422647,
          "sd": 1.30632
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.665908,
      "sd": 1.222983,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.99259,
          "sd": 1.196998
        },
        {
          "mean": 5,
          "observedMean": 5.007186,
          "sd": 1.197507
        },
        {
          "mean": 5,
          "observedMean": 5.019191,
          "sd": 1.196379
        },
        {
          "mean": 5,
          "observedMean": 5.027493,
          "sd": 1.196515
        },
        {
          "mean": 5,
          "observedMean": 5.038357,
          "sd": 1.198073
        },
        {
          "mean": 5,
          "observedMean": 5.044149,
          "sd": 1.199526
        },
        {
          "mean": 5,
          "observedMean": 5.0165,
          "sd": 1.197293
        },
        {
          "mean": 5,
          "observedMean": 4.994958,
          "sd": 1.198129
        },
        {
          "mean": 5,
          "observedMean": 4.972958,
          "sd": 1.195467
        },
        {
          "mean": 5,
          "observedMean": 4.954064,
          "sd": 1.199139
        },
        {
          "mean": 5,
          "observedMean": 4.931908,
          "sd": 1.198596
        },
        {
          "mean": 5,
          "observedMean": 4.884583,
          "sd": 1.202696
        },
        {
          "mean": 5,
          "observedMean": 4.861254,
          "sd": 1.202163
        },
        {
          "mean": 5,
          "observedMean": 4.837912,
          "sd": 1.207385
        },
        {
          "mean": 5,
          "observedMean": 4.784417,
          "sd": 1.213321
        },
        {
          "mean": 5,
          "observedMean": 4.75475,
          "sd": 1.215174
        },
        {
          "mean": 5,
          "observedMean": 4.72784,
          "sd": 1.218079
        },
        {
          "mean": 5,
          "observedMean": 4.702581,
          "sd": 1.220399
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.865194,
      "sd": 1.244155,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.982348,
          "sd": 1.228623
        },
        {
          "mean": 5,
          "observedMean": 4.973598,
          "sd": 1.226534
        },
        {
          "mean": 5,
          "observedMean": 4.960279,
          "sd": 1.227354
        },
        {
          "mean": 5,
          "observedMean": 4.949764,
          "sd": 1.225121
        },
        {
          "mean": 5,
          "observedMean": 4.961298,
          "sd": 1.224657
        },
        {
          "mean": 5,
          "observedMean": 4.973693,
          "sd": 1.223155
        },
        {
          "mean": 5,
          "observedMean": 4.967208,
          "sd": 1.225038
        },
        {
          "mean": 5,
          "observedMean": 4.963728,
          "sd": 1.224939
        },
        {
          "mean": 5,
          "observedMean": 4.96142,
          "sd": 1.225593
        },
        {
          "mean": 5,
          "observedMean": 4.958163,
          "sd": 1.224931
        },
        {
          "mean": 5,
          "observedMean": 4.956731,
          "sd": 1.225505
        },
        {
          "mean": 5,
          "observedMean": 4.955688,
          "sd": 1.22515
        },
        {
          "mean": 5,
          "observedMean": 4.951778,
          "sd": 1.2276
        },
        {
          "mean": 5,
          "observedMean": 4.949699,
          "sd": 1.228252
        },
        {
          "mean": 5,
          "observedMean": 4.932363,
          "sd": 1.229077
        },
        {
          "mean": 5,
          "observedMean": 4.915156,
          "sd": 1.232892
        },
        {
          "mean": 5,
          "observedMean": 4.899992,
          "sd": 1.235256
        },
        {
          "mean": 5,
          "observedMean": 4.883365,
          "sd": 1.239154
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.760599,
      "sd": 1.284607,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.018165,
          "sd": 1.206976
        },
        {
          "mean": 5,
          "observedMean": 4.998646,
          "sd": 1.206581
        },
        {
          "mean": 5,
          "observedMean": 4.986037,
          "sd": 1.211417
        },
        {
          "mean": 5,
          "observedMean": 4.957943,
          "sd": 1.22036
        },
        {
          "mean": 5,
          "observedMean": 4.951168,
          "sd": 1.225042
        },
        {
          "mean": 5,
          "observedMean": 4.940302,
          "sd": 1.227226
        },
        {
          "mean": 5,
          "observedMean": 4.932923,
          "sd": 1.230328
        },
        {
          "mean": 5,
          "observedMean": 4.925405,
          "sd": 1.234885
        },
        {
          "mean": 5,
          "observedMean": 4.920113,
          "sd": 1.235065
        },
        {
          "mean": 5,
          "observedMean": 4.916302,
          "sd": 1.235739
        },
        {
          "mean": 5,
          "observedMean": 4.910935,
          "sd": 1.236064
        },
        {
          "mean": 5,
          "observedMean": 4.889689,
          "sd": 1.239272
        },
        {
          "mean": 5,
          "observedMean": 4.881877,
          "sd": 1.246342
        },
        {
          "mean": 5,
          "observedMean": 4.876141,
          "sd": 1.24941
        },
        {
          "mean": 5,
          "observedMean": 4.832581,
          "sd": 1.261106
        },
        {
          "mean": 5,
          "observedMean": 4.81565,
          "sd": 1.264368
        },
        {
          "mean": 5,
          "observedMean": 4.799736,
          "sd": 1.27024
        },
        {
          "mean": 5,
          "observedMean": 4.782497,
          "sd": 1.277489
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.208267,
      "sd": 3.346851,
      "ages": [
        {
          "mean": 19.64866,
          "sd": 0.762276
        },
        {
          "mean": 29.802122,
          "sd": 1.158271
        },
        {
          "mean": 34.004213,
          "sd": 1.353859
        },
        {
          "mean": 37.335093,
          "sd": 1.520141
        },
        {
          "mean": 40.172931,
          "sd": 1.6603
        },
        {
          "mean": 42.786524,
          "sd": 1.801485
        },
        {
          "mean": 45.319117,
          "sd": 1.942774
        },
        {
          "mean": 47.805111,
          "sd": 2.085207
        },
        {
          "mean": 50.18779,
          "sd": 2.219592
        },
        {
          "mean": 52.39902,
          "sd": 2.355668
        },
        {
          "mean": 54.405955,
          "sd": 2.478971
        },
        {
          "mean": 56.356161,
          "sd": 2.628999
        },
        {
          "mean": 58.579231,
          "sd": 2.837689
        },
        {
          "mean": 61.342054,
          "sd": 3.120348
        },
        {
          "mean": 64.247877,
          "sd": 3.334961
        },
        {
          "mean": 66.66484,
          "sd": 3.40911
        },
        {
          "mean": 68.274014,
          "sd": 3.381718
        },
        {
          "mean": 69.033239,
          "sd": 3.35191
        }
      ]
    },
    "female": {
      "mean": 64.09932,
      "sd": 3.053433,
      "ages": [
        {
          "mean": 19.35754,
          "sd": 0.750954
        },
        {
          "mean": 29.168257,
          "sd": 1.126157
        },
        {
          "mean": 33.479221,
          "sd": 1.342308
        },
        {
          "mean": 36.984513,
          "sd": 1.51204
        },
        {
          "mean": 39.661398,
          "sd": 1.64921
        },
        {
          "mean": 42.375269,
          "sd": 1.793956
        },
        {
          "mean": 45.134471,
          "sd": 1.946902
        },
        {
          "mean": 47.791335,
          "sd": 2.099726
        },
        {
          "mean": 50.183374,
          "sd": 2.236613
        },
        {
          "mean": 52.28778,
          "sd": 2.362245
        },
        {
          "mean": 54.320728,
          "sd": 2.51362
        },
        {
          "mean": 56.728644,
          "sd": 2.738316
        },
        {
          "mean": 59.4817,
          "sd": 2.974964
        },
        {
          "mean": 61.833008,
          "sd": 3.082577
        },
        {
          "mean": 63.311033,
          "sd": 3.077913
        },
        {
          "mean": 63.954579,
          "sd": 3.051669
        },
        {
          "mean": 64.091405,
          "sd": 3.05023
        },
        {
          "mean": 64.09932,
          "sd": 3.053433
        }
      ]
    }
  },
  "lifestyle": [
    {
      "mean": 4.97,
      "sd": 1.998775
    },
    {
      "mean": 4.977549,
      "sd": 1.981771
    },
    {
      "mean": 4.993716,
      "sd": 1.961285
    },
    {
      "mean": 5.017202,
      "sd": 1.940393
    },
    {
      "mean": 5.035985,
      "sd": 1.921219
    },
    {
      "mean": 5.054025,
      "sd": 1.902955
    },
    {
      "mean": 5.071385,
      "sd": 1.878129
    },
    {
      "mean": 5.091505,
      "sd": 1.85239
    },
    {
      "mean": 5.114016,
      "sd": 1.827631
    },
    {
      "mean": 5.13678,
      "sd": 1.807737
    },
    {
      "mean": 5.157489,
      "sd": 1.781567
    },
    {
      "mean": 5.172806,
      "sd": 1.761509
    },
    {
      "mean": 5.192165,
      "sd": 1.744696
    },
    {
      "mean": 5.212439,
      "sd": 1.727924
    },
    {
      "mean": 5.23309,
      "sd": 1.707775
    },
    {
      "mean": 5.250669,
      "sd": 1.687418
    },
    {
      "mean": 5.264941,
      "sd": 1.667388
    },
    {
      "mean": 5.278291,
      "sd": 1.652326
    }
  ]
};
