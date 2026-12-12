// Generated from seeded game lives; no real-world percentile tables.
// See calibration.reproduce below. Ages contain current same-age peer ratings;
// top-level stat and height moments describe age 18.
export const PERCENTILE_REFERENCE = {
  "calibration": {
    "samplesPerSex": 2000,
    "seedStart": 200001,
    "survivors": {
      "male": 1973,
      "female": 1976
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
      3987,
      3984,
      3980,
      3980,
      3976,
      3974,
      3972,
      3968,
      3967,
      3965,
      3962,
      3960,
      3960,
      3959,
      3958,
      3955,
      3951,
      3949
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
      "observedMean": 4.583581,
      "sd": 1.20749,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.013243,
          "sd": 1.20334
        },
        {
          "mean": 5,
          "observedMean": 5.038698,
          "sd": 1.20141
        },
        {
          "mean": 5,
          "observedMean": 5.062041,
          "sd": 1.202172
        },
        {
          "mean": 5,
          "observedMean": 5.080857,
          "sd": 1.201695
        },
        {
          "mean": 5,
          "observedMean": 5.089432,
          "sd": 1.201899
        },
        {
          "mean": 5,
          "observedMean": 5.094027,
          "sd": 1.199195
        },
        {
          "mean": 5,
          "observedMean": 5.061648,
          "sd": 1.197611
        },
        {
          "mean": 5,
          "observedMean": 5.025388,
          "sd": 1.194986
        },
        {
          "mean": 5,
          "observedMean": 4.99339,
          "sd": 1.194657
        },
        {
          "mean": 5,
          "observedMean": 4.958639,
          "sd": 1.193659
        },
        {
          "mean": 5,
          "observedMean": 4.924593,
          "sd": 1.192155
        },
        {
          "mean": 5,
          "observedMean": 4.890454,
          "sd": 1.192892
        },
        {
          "mean": 5,
          "observedMean": 4.857573,
          "sd": 1.190786
        },
        {
          "mean": 5,
          "observedMean": 4.824043,
          "sd": 1.190517
        },
        {
          "mean": 5,
          "observedMean": 4.777373,
          "sd": 1.192986
        },
        {
          "mean": 5,
          "observedMean": 4.727468,
          "sd": 1.197205
        },
        {
          "mean": 5,
          "observedMean": 4.678622,
          "sd": 1.202504
        },
        {
          "mean": 5,
          "observedMean": 4.634034,
          "sd": 1.205168
        }
      ]
    },
    "strength": {
      "mean": 5,
      "observedMean": 3.843393,
      "sd": 1.194945,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.025425,
          "sd": 1.223054
        },
        {
          "mean": 5,
          "observedMean": 5.028259,
          "sd": 1.220344
        },
        {
          "mean": 5,
          "observedMean": 5.031195,
          "sd": 1.221954
        },
        {
          "mean": 5,
          "observedMean": 5.018276,
          "sd": 1.223718
        },
        {
          "mean": 5,
          "observedMean": 5.007123,
          "sd": 1.22675
        },
        {
          "mean": 5,
          "observedMean": 4.993415,
          "sd": 1.229244
        },
        {
          "mean": 5,
          "observedMean": 4.903002,
          "sd": 1.227411
        },
        {
          "mean": 5,
          "observedMean": 4.813192,
          "sd": 1.224412
        },
        {
          "mean": 5,
          "observedMean": 4.724977,
          "sd": 1.221986
        },
        {
          "mean": 5,
          "observedMean": 4.636057,
          "sd": 1.219455
        },
        {
          "mean": 5,
          "observedMean": 4.546245,
          "sd": 1.216441
        },
        {
          "mean": 5,
          "observedMean": 4.45707,
          "sd": 1.213037
        },
        {
          "mean": 5,
          "observedMean": 4.370136,
          "sd": 1.209479
        },
        {
          "mean": 5,
          "observedMean": 4.282071,
          "sd": 1.208243
        },
        {
          "mean": 5,
          "observedMean": 4.193458,
          "sd": 1.206283
        },
        {
          "mean": 5,
          "observedMean": 4.104919,
          "sd": 1.203542
        },
        {
          "mean": 5,
          "observedMean": 4.017509,
          "sd": 1.199954
        },
        {
          "mean": 5,
          "observedMean": 3.930488,
          "sd": 1.196906
        }
      ]
    },
    "attractiveness": {
      "mean": 5,
      "observedMean": 4.974616,
      "sd": 1.177368,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.010893,
          "sd": 1.176351
        },
        {
          "mean": 5,
          "observedMean": 5.011981,
          "sd": 1.176967
        },
        {
          "mean": 5,
          "observedMean": 5.013281,
          "sd": 1.177168
        },
        {
          "mean": 5,
          "observedMean": 5.011075,
          "sd": 1.177324
        },
        {
          "mean": 5,
          "observedMean": 5.008877,
          "sd": 1.178
        },
        {
          "mean": 5,
          "observedMean": 5.006645,
          "sd": 1.177889
        },
        {
          "mean": 5,
          "observedMean": 5.003885,
          "sd": 1.177075
        },
        {
          "mean": 5,
          "observedMean": 4.999129,
          "sd": 1.174751
        },
        {
          "mean": 5,
          "observedMean": 4.995214,
          "sd": 1.175868
        },
        {
          "mean": 5,
          "observedMean": 4.990602,
          "sd": 1.176882
        },
        {
          "mean": 5,
          "observedMean": 4.988103,
          "sd": 1.176182
        },
        {
          "mean": 5,
          "observedMean": 4.982839,
          "sd": 1.175735
        },
        {
          "mean": 5,
          "observedMean": 4.977722,
          "sd": 1.174463
        },
        {
          "mean": 5,
          "observedMean": 4.972109,
          "sd": 1.175221
        },
        {
          "mean": 5,
          "observedMean": 4.971682,
          "sd": 1.176298
        },
        {
          "mean": 5,
          "observedMean": 4.972428,
          "sd": 1.17744
        },
        {
          "mean": 5,
          "observedMean": 4.973386,
          "sd": 1.176547
        },
        {
          "mean": 5,
          "observedMean": 4.973392,
          "sd": 1.176711
        }
      ]
    },
    "social": {
      "mean": 5,
      "observedMean": 4.500922,
      "sd": 1.292765,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.03477,
          "sd": 1.221236
        },
        {
          "mean": 5,
          "observedMean": 5.052012,
          "sd": 1.223302
        },
        {
          "mean": 5,
          "observedMean": 5.070243,
          "sd": 1.224044
        },
        {
          "mean": 5,
          "observedMean": 5.086415,
          "sd": 1.227261
        },
        {
          "mean": 5,
          "observedMean": 5.091118,
          "sd": 1.230057
        },
        {
          "mean": 5,
          "observedMean": 5.08909,
          "sd": 1.233119
        },
        {
          "mean": 5,
          "observedMean": 5.040038,
          "sd": 1.237125
        },
        {
          "mean": 5,
          "observedMean": 4.988542,
          "sd": 1.238896
        },
        {
          "mean": 5,
          "observedMean": 4.94745,
          "sd": 1.240984
        },
        {
          "mean": 5,
          "observedMean": 4.901888,
          "sd": 1.243357
        },
        {
          "mean": 5,
          "observedMean": 4.855274,
          "sd": 1.242448
        },
        {
          "mean": 5,
          "observedMean": 4.811007,
          "sd": 1.245269
        },
        {
          "mean": 5,
          "observedMean": 4.764583,
          "sd": 1.250947
        },
        {
          "mean": 5,
          "observedMean": 4.718891,
          "sd": 1.255311
        },
        {
          "mean": 5,
          "observedMean": 4.672579,
          "sd": 1.264228
        },
        {
          "mean": 5,
          "observedMean": 4.62928,
          "sd": 1.271875
        },
        {
          "mean": 5,
          "observedMean": 4.588417,
          "sd": 1.279346
        },
        {
          "mean": 5,
          "observedMean": 4.544138,
          "sd": 1.284013
        }
      ]
    },
    "creativity": {
      "mean": 5,
      "observedMean": 4.669752,
      "sd": 1.188165,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.99259,
          "sd": 1.196998
        },
        {
          "mean": 5,
          "observedMean": 5.011209,
          "sd": 1.19857
        },
        {
          "mean": 5,
          "observedMean": 5.028614,
          "sd": 1.195333
        },
        {
          "mean": 5,
          "observedMean": 5.041693,
          "sd": 1.196581
        },
        {
          "mean": 5,
          "observedMean": 5.056209,
          "sd": 1.197614
        },
        {
          "mean": 5,
          "observedMean": 5.063808,
          "sd": 1.197551
        },
        {
          "mean": 5,
          "observedMean": 5.035229,
          "sd": 1.196061
        },
        {
          "mean": 5,
          "observedMean": 5.007958,
          "sd": 1.193156
        },
        {
          "mean": 5,
          "observedMean": 4.981759,
          "sd": 1.194414
        },
        {
          "mean": 5,
          "observedMean": 4.953277,
          "sd": 1.195311
        },
        {
          "mean": 5,
          "observedMean": 4.926837,
          "sd": 1.192053
        },
        {
          "mean": 5,
          "observedMean": 4.895131,
          "sd": 1.192015
        },
        {
          "mean": 5,
          "observedMean": 4.868525,
          "sd": 1.192254
        },
        {
          "mean": 5,
          "observedMean": 4.841073,
          "sd": 1.188871
        },
        {
          "mean": 5,
          "observedMean": 4.803769,
          "sd": 1.187045
        },
        {
          "mean": 5,
          "observedMean": 4.771577,
          "sd": 1.186606
        },
        {
          "mean": 5,
          "observedMean": 4.739654,
          "sd": 1.18624
        },
        {
          "mean": 5,
          "observedMean": 4.710109,
          "sd": 1.186749
        }
      ]
    },
    "health": {
      "mean": 5,
      "observedMean": 4.916825,
      "sd": 1.235061,
      "ages": [
        {
          "mean": 5,
          "observedMean": 4.982348,
          "sd": 1.228623
        },
        {
          "mean": 5,
          "observedMean": 4.973557,
          "sd": 1.224363
        },
        {
          "mean": 5,
          "observedMean": 4.962593,
          "sd": 1.223429
        },
        {
          "mean": 5,
          "observedMean": 4.95605,
          "sd": 1.223469
        },
        {
          "mean": 5,
          "observedMean": 4.965882,
          "sd": 1.221782
        },
        {
          "mean": 5,
          "observedMean": 4.980568,
          "sd": 1.218036
        },
        {
          "mean": 5,
          "observedMean": 4.975946,
          "sd": 1.217415
        },
        {
          "mean": 5,
          "observedMean": 4.97136,
          "sd": 1.218822
        },
        {
          "mean": 5,
          "observedMean": 4.969871,
          "sd": 1.216646
        },
        {
          "mean": 5,
          "observedMean": 4.968475,
          "sd": 1.21643
        },
        {
          "mean": 5,
          "observedMean": 4.965044,
          "sd": 1.216869
        },
        {
          "mean": 5,
          "observedMean": 4.964253,
          "sd": 1.218013
        },
        {
          "mean": 5,
          "observedMean": 4.961768,
          "sd": 1.220972
        },
        {
          "mean": 5,
          "observedMean": 4.958434,
          "sd": 1.224902
        },
        {
          "mean": 5,
          "observedMean": 4.951533,
          "sd": 1.227459
        },
        {
          "mean": 5,
          "observedMean": 4.939871,
          "sd": 1.231616
        },
        {
          "mean": 5,
          "observedMean": 4.930104,
          "sd": 1.234095
        },
        {
          "mean": 5,
          "observedMean": 4.92533,
          "sd": 1.234896
        }
      ]
    },
    "stability": {
      "mean": 5,
      "observedMean": 4.789481,
      "sd": 1.295119,
      "ages": [
        {
          "mean": 5,
          "observedMean": 5.018165,
          "sd": 1.206976
        },
        {
          "mean": 5,
          "observedMean": 5.003198,
          "sd": 1.211864
        },
        {
          "mean": 5,
          "observedMean": 4.986975,
          "sd": 1.218309
        },
        {
          "mean": 5,
          "observedMean": 4.957585,
          "sd": 1.227269
        },
        {
          "mean": 5,
          "observedMean": 4.951136,
          "sd": 1.233118
        },
        {
          "mean": 5,
          "observedMean": 4.943521,
          "sd": 1.233488
        },
        {
          "mean": 5,
          "observedMean": 4.938271,
          "sd": 1.234626
        },
        {
          "mean": 5,
          "observedMean": 4.932072,
          "sd": 1.241532
        },
        {
          "mean": 5,
          "observedMean": 4.929851,
          "sd": 1.240515
        },
        {
          "mean": 5,
          "observedMean": 4.926867,
          "sd": 1.239059
        },
        {
          "mean": 5,
          "observedMean": 4.919934,
          "sd": 1.24506
        },
        {
          "mean": 5,
          "observedMean": 4.913549,
          "sd": 1.249179
        },
        {
          "mean": 5,
          "observedMean": 4.904321,
          "sd": 1.257341
        },
        {
          "mean": 5,
          "observedMean": 4.89577,
          "sd": 1.266411
        },
        {
          "mean": 5,
          "observedMean": 4.869927,
          "sd": 1.274642
        },
        {
          "mean": 5,
          "observedMean": 4.85573,
          "sd": 1.279795
        },
        {
          "mean": 5,
          "observedMean": 4.835244,
          "sd": 1.28223
        },
        {
          "mean": 5,
          "observedMean": 4.815588,
          "sd": 1.289779
        }
      ]
    }
  },
  "height": {
    "male": {
      "mean": 69.237658,
      "sd": 3.284663,
      "ages": [
        {
          "mean": 19.64866,
          "sd": 0.762276
        },
        {
          "mean": 29.81866,
          "sd": 1.134133
        },
        {
          "mean": 34.000658,
          "sd": 1.340719
        },
        {
          "mean": 37.334962,
          "sd": 1.512585
        },
        {
          "mean": 40.174032,
          "sd": 1.65032
        },
        {
          "mean": 42.785189,
          "sd": 1.788015
        },
        {
          "mean": 45.325665,
          "sd": 1.91815
        },
        {
          "mean": 47.816447,
          "sd": 2.045798
        },
        {
          "mean": 50.202506,
          "sd": 2.164046
        },
        {
          "mean": 52.415207,
          "sd": 2.29041
        },
        {
          "mean": 54.424955,
          "sd": 2.414293
        },
        {
          "mean": 56.375899,
          "sd": 2.562406
        },
        {
          "mean": 58.607756,
          "sd": 2.769378
        },
        {
          "mean": 61.357357,
          "sd": 3.059262
        },
        {
          "mean": 64.262259,
          "sd": 3.272745
        },
        {
          "mean": 66.67633,
          "sd": 3.34365
        },
        {
          "mean": 68.295478,
          "sd": 3.315709
        },
        {
          "mean": 69.067765,
          "sd": 3.291141
        }
      ]
    },
    "female": {
      "mean": 64.033472,
      "sd": 3.043044,
      "ages": [
        {
          "mean": 19.35754,
          "sd": 0.750954
        },
        {
          "mean": 29.148561,
          "sd": 1.146443
        },
        {
          "mean": 33.447421,
          "sd": 1.349394
        },
        {
          "mean": 36.951301,
          "sd": 1.523867
        },
        {
          "mean": 39.624249,
          "sd": 1.663833
        },
        {
          "mean": 42.329266,
          "sd": 1.807619
        },
        {
          "mean": 45.089658,
          "sd": 1.965436
        },
        {
          "mean": 47.740941,
          "sd": 2.111061
        },
        {
          "mean": 50.117511,
          "sd": 2.238687
        },
        {
          "mean": 52.220841,
          "sd": 2.364175
        },
        {
          "mean": 54.255729,
          "sd": 2.509018
        },
        {
          "mean": 56.667311,
          "sd": 2.731355
        },
        {
          "mean": 59.417259,
          "sd": 2.974238
        },
        {
          "mean": 61.761166,
          "sd": 3.088621
        },
        {
          "mean": 63.239682,
          "sd": 3.07731
        },
        {
          "mean": 63.886601,
          "sd": 3.052119
        },
        {
          "mean": 64.026071,
          "sd": 3.048469
        },
        {
          "mean": 64.028327,
          "sd": 3.045979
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
      "mean": 4.984562,
      "sd": 1.976421
    },
    {
      "mean": 4.998176,
      "sd": 1.955848
    },
    {
      "mean": 5.016143,
      "sd": 1.935285
    },
    {
      "mean": 5.033904,
      "sd": 1.909892
    },
    {
      "mean": 5.057447,
      "sd": 1.885282
    },
    {
      "mean": 5.074723,
      "sd": 1.864523
    },
    {
      "mean": 5.094679,
      "sd": 1.842057
    },
    {
      "mean": 5.116568,
      "sd": 1.821895
    },
    {
      "mean": 5.141018,
      "sd": 1.800545
    },
    {
      "mean": 5.157667,
      "sd": 1.781675
    },
    {
      "mean": 5.179389,
      "sd": 1.764008
    },
    {
      "mean": 5.196394,
      "sd": 1.740743
    },
    {
      "mean": 5.216916,
      "sd": 1.722529
    },
    {
      "mean": 5.234189,
      "sd": 1.699917
    },
    {
      "mean": 5.247955,
      "sd": 1.684617
    },
    {
      "mean": 5.259846,
      "sd": 1.667294
    },
    {
      "mean": 5.271144,
      "sd": 1.653105
    }
  ]
};
