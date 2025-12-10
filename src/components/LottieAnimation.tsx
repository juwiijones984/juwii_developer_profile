import Lottie from 'lottie-react';

interface LottieAnimationProps {
  animationData: any;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export function LottieAnimation({ 
  animationData, 
  className = '', 
  loop = true, 
  autoplay = true 
}: LottieAnimationProps) {
  return (
    <Lottie
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      className={className}
    />
  );
}

// JSON animation data for coding/developer theme
export const codingAnimationData = {
  "v": "5.7.4",
  "fr": 30,
  "ip": 0,
  "op": 90,
  "w": 200,
  "h": 200,
  "nm": "Coding",
  "ddd": 0,
  "assets": [],
  "layers": [
    {
      "ddd": 0,
      "ind": 1,
      "ty": 4,
      "nm": "bracket-left",
      "sr": 1,
      "ks": {
        "o": { "a": 0, "k": 100 },
        "r": { 
          "a": 1,
          "k": [
            { "t": 0, "s": [0], "h": 0 },
            { "t": 45, "s": [360], "h": 0 },
            { "t": 90, "s": [720], "h": 0 }
          ]
        },
        "p": { "a": 0, "k": [60, 100, 0] },
        "a": { "a": 0, "k": [0, 0, 0] },
        "s": { "a": 0, "k": [100, 100, 100] }
      },
      "ao": 0,
      "shapes": [
        {
          "ty": "gr",
          "it": [
            {
              "ty": "rc",
              "d": 1,
              "s": { "a": 0, "k": [30, 60] },
              "p": { "a": 0, "k": [0, 0] },
              "r": { "a": 0, "k": 5 }
            },
            {
              "ty": "fl",
              "c": { "a": 0, "k": [0.659, 0.361, 0.969, 1] },
              "o": { "a": 0, "k": 100 }
            }
          ]
        }
      ],
      "ip": 0,
      "op": 90,
      "st": 0,
      "bm": 0
    },
    {
      "ddd": 0,
      "ind": 2,
      "ty": 4,
      "nm": "bracket-right",
      "sr": 1,
      "ks": {
        "o": { "a": 0, "k": 100 },
        "r": { 
          "a": 1,
          "k": [
            { "t": 0, "s": [0], "h": 0 },
            { "t": 45, "s": [-360], "h": 0 },
            { "t": 90, "s": [-720], "h": 0 }
          ]
        },
        "p": { "a": 0, "k": [140, 100, 0] },
        "a": { "a": 0, "k": [0, 0, 0] },
        "s": { "a": 0, "k": [100, 100, 100] }
      },
      "ao": 0,
      "shapes": [
        {
          "ty": "gr",
          "it": [
            {
              "ty": "rc",
              "d": 1,
              "s": { "a": 0, "k": [30, 60] },
              "p": { "a": 0, "k": [0, 0] },
              "r": { "a": 0, "k": 5 }
            },
            {
              "ty": "fl",
              "c": { "a": 0, "k": [0.925, 0.282, 0.596, 1] },
              "o": { "a": 0, "k": 100 }
            }
          ]
        }
      ],
      "ip": 0,
      "op": 90,
      "st": 0,
      "bm": 0
    },
    {
      "ddd": 0,
      "ind": 3,
      "ty": 4,
      "nm": "center-code",
      "sr": 1,
      "ks": {
        "o": { 
          "a": 1,
          "k": [
            { "t": 0, "s": [0], "h": 0 },
            { "t": 15, "s": [100], "h": 0 },
            { "t": 75, "s": [100], "h": 0 },
            { "t": 90, "s": [0], "h": 0 }
          ]
        },
        "r": { "a": 0, "k": 0 },
        "p": { "a": 0, "k": [100, 100, 0] },
        "a": { "a": 0, "k": [0, 0, 0] },
        "s": { 
          "a": 1,
          "k": [
            { "t": 0, "s": [0, 0, 100], "h": 0 },
            { "t": 15, "s": [120, 120, 100], "h": 0 },
            { "t": 30, "s": [100, 100, 100], "h": 0 }
          ]
        }
      },
      "ao": 0,
      "shapes": [
        {
          "ty": "gr",
          "it": [
            {
              "ty": "rc",
              "d": 1,
              "s": { "a": 0, "k": [40, 8] },
              "p": { "a": 0, "k": [0, 0] },
              "r": { "a": 0, "k": 3 }
            },
            {
              "ty": "fl",
              "c": { "a": 0, "k": [0.024, 0.698, 0.831, 1] },
              "o": { "a": 0, "k": 100 }
            }
          ]
        }
      ],
      "ip": 0,
      "op": 90,
      "st": 0,
      "bm": 0
    }
  ]
};

// Rocket/Success animation
export const rocketAnimationData = {
  "v": "5.7.4",
  "fr": 30,
  "ip": 0,
  "op": 60,
  "w": 200,
  "h": 200,
  "nm": "Rocket",
  "ddd": 0,
  "assets": [],
  "layers": [
    {
      "ddd": 0,
      "ind": 1,
      "ty": 4,
      "nm": "rocket",
      "sr": 1,
      "ks": {
        "o": { "a": 0, "k": 100 },
        "r": { "a": 0, "k": -45 },
        "p": { 
          "a": 1,
          "k": [
            { "t": 0, "s": [150, 150, 0], "h": 0, "to": [-8.33, -8.33, 0], "ti": [8.33, 8.33, 0] },
            { "t": 60, "s": [50, 50, 0], "h": 0 }
          ]
        },
        "a": { "a": 0, "k": [0, 0, 0] },
        "s": { "a": 0, "k": [100, 100, 100] }
      },
      "ao": 0,
      "shapes": [
        {
          "ty": "gr",
          "it": [
            {
              "ty": "el",
              "d": 1,
              "s": { "a": 0, "k": [40, 60] },
              "p": { "a": 0, "k": [0, 0] }
            },
            {
              "ty": "fl",
              "c": { "a": 0, "k": [0.659, 0.361, 0.969, 1] },
              "o": { "a": 0, "k": 100 }
            }
          ]
        }
      ],
      "ip": 0,
      "op": 60,
      "st": 0,
      "bm": 0
    }
  ]
};
