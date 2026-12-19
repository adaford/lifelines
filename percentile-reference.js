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
      "observedMean": 4.599447,
      "sd": 1.227426,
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
          "observedMean": 5.027958,
          "sd": 1.201697
        },
        {
          "mean": 5,
          "observedMean": 4.996277,
          "sd": 1.200092
        },
        {
          "mean": 5,
          "observedMean": 4.959409,
          "sd": 1.203214
        },
        {
          "mean": 5,
          "observedMean": 4.926155,
          "sd": 1.202451
        },
        {
          "mean": 5,
          "observedMean": 4.893806,
          "sd": 1.201843
        },
        {
          "mean": 5,
          "observedMean": 4.856034,
          "sd": 1.20607
        },
        {
          "mean": 5,
          "observedMean": 4.821387,
          "sd": 1.210422
        },
        {
          "mean": 5,
          "observedMean": 4.774197,
          "sd": 1.212077
        },
        {
          "mean": 5,
          "observedMean": 4.736096,
          "sd": 1.218113
        },
        {
          "mean": 5,
          "observedMean": 4.689784,
          "sd": 1.218642
        },
        {
          "mean": 5,
          "observedMean": 4.645209,
          "sd": 1.223023
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.964839,
      "sd": 1.215963,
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
          "observedMean": 5.033317,
          "sd": 1.225555
        },
        {
          "mean": 5,
          "observedMean": 5.030003,
          "sd": 1.228817
        },
        {
          "mean": 5,
          "observedMean": 5.031259,
          "sd": 1.232073
        },
        {
          "mean": 5,
          "observedMean": 4.943459,
          "sd": 1.229718
        },
        {
          "mean": 5,
          "observedMean": 4.860302,
          "sd": 1.22747
        },
        {
          "mean": 5,
          "observedMean": 4.777574,
          "sd": 1.224559
        },
        {
          "mean": 5,
          "observedMean": 4.692188,
          "sd": 1.223448
        },
        {
          "mean": 5,
          "observedMean": 4.606857,
          "sd": 1.222891
        },
        {
          "mean": 5,
          "observedMean": 4.526143,
          "sd": 1.221468
        },
        {
          "mean": 5,
          "observedMean": 4.442987,
          "sd": 1.221623
        },
        {
          "mean": 5,
          "observedMean": 4.362285,
          "sd": 1.220594
        },
        {
          "mean": 5,
          "observedMean": 4.282748,
          "sd": 1.21981
        },
        {
          "mean": 5,
          "observedMean": 4.20072,
          "sd": 1.219581
        },
        {
          "mean": 5,
          "observedMean": 4.12092,
          "sd": 1.219077
        },
        {
          "mean": 5,
          "observedMean": 4.040556,
          "sd": 1.216745
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.981493,
      "sd": 1.171329,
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
          "observedMean": 4.991498,
          "sd": 1.175157
        },
        {
          "mean": 5,
          "observedMean": 4.986694,
          "sd": 1.174719
        },
        {
          "mean": 5,
          "observedMean": 4.982779,
          "sd": 1.173778
        },
        {
          "mean": 5,
          "observedMean": 4.978912,
          "sd": 1.17313
        },
        {
          "mean": 5,
          "observedMean": 4.974213,
          "sd": 1.173059
        },
        {
          "mean": 5,
          "observedMean": 4.969476,
          "sd": 1.173014
        },
        {
          "mean": 5,
          "observedMean": 4.972042,
          "sd": 1.173659
        },
        {
          "mean": 5,
          "observedMean": 4.974015,
          "sd": 1.172364
        },
        {
          "mean": 5,
          "observedMean": 4.975416,
          "sd": 1.172131
        },
        {
          "mean": 5,
          "observedMean": 4.978577,
          "sd": 1.172178
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.375085,
      "sd": 1.315038,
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
          "observedMean": 5.078401,
          "sd": 1.221873
        },
        {
          "mean": 5,
          "observedMean": 5.0816,
          "sd": 1.228675
        },
        {
          "mean": 5,
          "observedMean": 5.078004,
          "sd": 1.231421
        },
        {
          "mean": 5,
          "observedMean": 5.025225,
          "sd": 1.233769
        },
        {
          "mean": 5,
          "observedMean": 4.969634,
          "sd": 1.237691
        },
        {
          "mean": 5,
          "observedMean": 4.912984,
          "sd": 1.240968
        },
        {
          "mean": 5,
          "observedMean": 4.860727,
          "sd": 1.245872
        },
        {
          "mean": 5,
          "observedMean": 4.803651,
          "sd": 1.25075
        },
        {
          "mean": 5,
          "observedMean": 4.738743,
          "sd": 1.253112
        },
        {
          "mean": 5,
          "observedMean": 4.687344,
          "sd": 1.257232
        },
        {
          "mean": 5,
          "observedMean": 4.637768,
          "sd": 1.258658
        },
        {
          "mean": 5,
          "observedMean": 4.565056,
          "sd": 1.280266
        },
        {
          "mean": 5,
          "observedMean": 4.51907,
          "sd": 1.283786
        },
        {
          "mean": 5,
          "observedMean": 4.471083,
          "sd": 1.290954
        },
        {
          "mean": 5,
          "observedMean": 4.423654,
          "sd": 1.305496
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.668015,
      "sd": 1.223428,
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
          "observedMean": 5.016818,
          "sd": 1.197279
        },
        {
          "mean": 5,
          "observedMean": 4.99545,
          "sd": 1.197876
        },
        {
          "mean": 5,
          "observedMean": 4.973627,
          "sd": 1.195434
        },
        {
          "mean": 5,
          "observedMean": 4.954722,
          "sd": 1.1993
        },
        {
          "mean": 5,
          "observedMean": 4.932592,
          "sd": 1.198739
        },
        {
          "mean": 5,
          "observedMean": 4.885357,
          "sd": 1.202854
        },
        {
          "mean": 5,
          "observedMean": 4.862132,
          "sd": 1.202249
        },
        {
          "mean": 5,
          "observedMean": 4.839124,
          "sd": 1.207596
        },
        {
          "mean": 5,
          "observedMean": 4.786066,
          "sd": 1.213805
        },
        {
          "mean": 5,
          "observedMean": 4.756477,
          "sd": 1.215936
        },
        {
          "mean": 5,
          "observedMean": 4.729691,
          "sd": 1.218726
        },
        {
          "mean": 5,
          "observedMean": 4.70456,
          "sd": 1.220817
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.865486,
      "sd": 1.243725,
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
          "observedMean": 4.963746,
          "sd": 1.224923
        },
        {
          "mean": 5,
          "observedMean": 4.961463,
          "sd": 1.225562
        },
        {
          "mean": 5,
          "observedMean": 4.958205,
          "sd": 1.2249
        },
        {
          "mean": 5,
          "observedMean": 4.956774,
          "sd": 1.225474
        },
        {
          "mean": 5,
          "observedMean": 4.955736,
          "sd": 1.225115
        },
        {
          "mean": 5,
          "observedMean": 4.951826,
          "sd": 1.227565
        },
        {
          "mean": 5,
          "observedMean": 4.949717,
          "sd": 1.228277
        },
        {
          "mean": 5,
          "observedMean": 4.932497,
          "sd": 1.229079
        },
        {
          "mean": 5,
          "observedMean": 4.915133,
          "sd": 1.23295
        },
        {
          "mean": 5,
          "observedMean": 4.899924,
          "sd": 1.235253
        },
        {
          "mean": 5,
          "observedMean": 4.883664,
          "sd": 1.238831
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.760305,
      "sd": 1.284936,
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
          "observedMean": 4.951127,
          "sd": 1.225024
        },
        {
          "mean": 5,
          "observedMean": 4.940262,
          "sd": 1.227208
        },
        {
          "mean": 5,
          "observedMean": 4.932882,
          "sd": 1.23031
        },
        {
          "mean": 5,
          "observedMean": 4.925364,
          "sd": 1.234866
        },
        {
          "mean": 5,
          "observedMean": 4.920164,
          "sd": 1.235132
        },
        {
          "mean": 5,
          "observedMean": 4.916282,
          "sd": 1.235856
        },
        {
          "mean": 5,
          "observedMean": 4.910788,
          "sd": 1.236187
        },
        {
          "mean": 5,
          "observedMean": 4.889562,
          "sd": 1.239414
        },
        {
          "mean": 5,
          "observedMean": 4.881679,
          "sd": 1.246543
        },
        {
          "mean": 5,
          "observedMean": 4.875896,
          "sd": 1.24965
        },
        {
          "mean": 5,
          "observedMean": 4.832335,
          "sd": 1.261336
        },
        {
          "mean": 5,
          "observedMean": 4.815343,
          "sd": 1.264524
        },
        {
          "mean": 5,
          "observedMean": 4.799445,
          "sd": 1.270571
        },
        {
          "mean": 5,
          "observedMean": 4.782395,
          "sd": 1.2778
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.208425,
      "sd": 3.347001,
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
          "mean": 50.187785,
          "sd": 2.2196
        },
        {
          "mean": 52.39901,
          "sd": 2.355682
        },
        {
          "mean": 54.405939,
          "sd": 2.478991
        },
        {
          "mean": 56.356146,
          "sd": 2.629018
        },
        {
          "mean": 58.579211,
          "sd": 2.83771
        },
        {
          "mean": 61.342028,
          "sd": 3.120373
        },
        {
          "mean": 64.248242,
          "sd": 3.335039
        },
        {
          "mean": 66.665008,
          "sd": 3.409195
        },
        {
          "mean": 68.274121,
          "sd": 3.381837
        },
        {
          "mean": 69.033396,
          "sd": 3.352068
        }
      ]
    },
    "female": {
      "mean": 64.099726,
      "sd": 3.053759,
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
          "mean": 50.183379,
          "sd": 2.236615
        },
        {
          "mean": 52.287795,
          "sd": 2.362252
        },
        {
          "mean": 54.32093,
          "sd": 2.513715
        },
        {
          "mean": 56.729004,
          "sd": 2.738435
        },
        {
          "mean": 59.482372,
          "sd": 2.975109
        },
        {
          "mean": 61.833641,
          "sd": 3.082718
        },
        {
          "mean": 63.311586,
          "sd": 3.078165
        },
        {
          "mean": 63.955046,
          "sd": 3.05198
        },
        {
          "mean": 64.091811,
          "sd": 3.050557
        },
        {
          "mean": 64.099726,
          "sd": 3.053759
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
      "mean": 4.978338,
      "sd": 1.9829
    },
    {
      "mean": 4.995432,
      "sd": 1.963736
    },
    {
      "mean": 5.019815,
      "sd": 1.944088
    },
    {
      "mean": 5.039449,
      "sd": 1.92607
    },
    {
      "mean": 5.058538,
      "sd": 1.909214
    },
    {
      "mean": 5.077038,
      "sd": 1.885921
    },
    {
      "mean": 5.098127,
      "sd": 1.861412
    },
    {
      "mean": 5.12145,
      "sd": 1.837653
    },
    {
      "mean": 5.145198,
      "sd": 1.819156
    },
    {
      "mean": 5.166874,
      "sd": 1.794146
    },
    {
      "mean": 5.183363,
      "sd": 1.77548
    },
    {
      "mean": 5.203608,
      "sd": 1.759684
    },
    {
      "mean": 5.224784,
      "sd": 1.743996
    },
    {
      "mean": 5.246478,
      "sd": 1.724797
    },
    {
      "mean": 5.264788,
      "sd": 1.70502
    },
    {
      "mean": 5.280057,
      "sd": 1.68668
    },
    {
      "mean": 5.294486,
      "sd": 1.673061
    }
  ]
};
