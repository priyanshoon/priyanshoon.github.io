import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";
import { loadImageDataUri } from "../loadOgImage";

const CREAM = "#fbf1c7";
const ORANGE = "#fe8019";
const RED = "#fb4934";
const YELLOW = "#fabd2f";
const MUTED = "#d5c4a1";
const FAINT = "#a89984";

const gridLines = [
  ...Array.from({ length: 11 }, (_, i) => ({
    type: "div",
    props: {
      style: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: `${i * 120}px`,
        width: "1px",
        background: "rgba(235, 219, 178, 0.06)",
      },
    },
  })),
  ...Array.from({ length: 5 }, (_, i) => ({
    type: "div",
    props: {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        top: `${(i + 1) * 105}px`,
        height: "1px",
        background: "rgba(235, 219, 178, 0.06)",
      },
    },
  })),
];

const corner = (position, borders) => ({
  type: "div",
  props: {
    style: {
      position: "absolute",
      width: "24px",
      height: "24px",
      ...position,
      ...borders,
    },
  },
});

export default async () => {
  return satori(
    {
      type: "div",
      props: {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "hidden",
          color: CREAM,
          fontFamily: "Geist Mono",
          background: "#1d2021",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "1200px",
                height: "630px",
                backgroundImage:
                  "radial-gradient(circle at 80% 36%, rgba(254, 128, 25, 0.34) 0%, rgba(251, 73, 52, 0.1) 28%, rgba(29, 32, 33, 0) 58%), radial-gradient(circle at 67% 78%, rgba(211, 134, 155, 0.18) 0%, rgba(29, 32, 33, 0) 55%), linear-gradient(135deg, #1d2021 0%, #282828 55%, #32302f 100%)",
              },
            },
          },
          ...gridLines,
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "32px",
                right: "-120px",
                width: "560px",
                height: "560px",
                borderRadius: "50%",
                border: "1px solid rgba(254, 128, 25, 0.34)",
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "-66px",
                right: "-218px",
                width: "760px",
                height: "760px",
                borderRadius: "50%",
                border: "1px solid rgba(235, 219, 178, 0.12)",
              },
            },
          },
          {
            type: "img",
            props: {
              src: loadImageDataUri("assets/images/yoru.png"),
              style: {
                position: "absolute",
                top: "-12px",
                right: "4px",
                width: "530px",
                height: "836px",
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "58px",
                left: "58px",
                width: "610px",
                height: "514px",
                display: "flex",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      position: "absolute",
                      top: "4px",
                      left: 0,
                      width: "3px",
                      height: "310px",
                      background:
                        "linear-gradient(180deg, #fe8019 0%, rgba(254, 128, 25, 0) 100%)",
                    },
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      marginLeft: "28px",
                      width: "560px",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  marginBottom: "26px",
                                },
                                children: [
                                  {
                                    type: "div",
                                    props: {
                                      style: {
                                        width: "14px",
                                        height: "14px",
                                        background: RED,
                                        marginRight: "14px",
                                      },
                                    },
                                  },
                                  {
                                    type: "span",
                                    props: {
                                      style: {
                                        fontSize: "22px",
                                        fontWeight: 700,
                                        letterSpacing: "5px",
                                        color: YELLOW,
                                      },
                                      children: "PRIYANSHU GUPTA",
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              type: "div",
                              props: {
                                style: {
                                  display: "flex",
                                  alignItems: "flex-end",
                                  marginBottom: "28px",
                                },
                                children: [
                                  {
                                    type: "span",
                                    props: {
                                      style: {
                                        fontSize: "82px",
                                        fontWeight: 700,
                                        lineHeight: 0.95,
                                        letterSpacing: "-2px",
                                        color: CREAM,
                                      },
                                      children: SITE.title,
                                    },
                                  },
                                  {
                                    type: "div",
                                    props: {
                                      style: {
                                        width: "18px",
                                        height: "74px",
                                        background: ORANGE,
                                        marginLeft: "8px",
                                        marginBottom: "4px",
                                      },
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              type: "p",
                              props: {
                                style: {
                                  margin: 0,
                                  maxWidth: "540px",
                                  fontSize: "27px",
                                  lineHeight: 1.55,
                                  color: MUTED,
                                },
                                children: SITE.desc,
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                            paddingTop: "18px",
                            borderTop: "1px solid rgba(235, 219, 178, 0.24)",
                          },
                          children: [
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "21px",
                                  fontWeight: 700,
                                  color: CREAM,
                                },
                                children: new URL(SITE.website).hostname,
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "16px",
                                  letterSpacing: "2px",
                                  color: FAINT,
                                },
                                children: "THOUGHTS / RANTS / CODE",
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "20px",
                left: "20px",
                right: "20px",
                bottom: "20px",
                border: "1px solid rgba(235, 219, 178, 0.18)",
              },
            },
          },
          corner(
            { top: "20px", left: "20px" },
            {
              borderTop: `2px solid ${ORANGE}`,
              borderLeft: `2px solid ${ORANGE}`,
            }
          ),
          corner(
            { top: "20px", right: "20px" },
            {
              borderTop: `2px solid ${ORANGE}`,
              borderRight: `2px solid ${ORANGE}`,
            }
          ),
          corner(
            { bottom: "20px", left: "20px" },
            {
              borderBottom: `2px solid ${ORANGE}`,
              borderLeft: `2px solid ${ORANGE}`,
            }
          ),
          corner(
            { bottom: "20px", right: "20px" },
            {
              borderBottom: `2px solid ${ORANGE}`,
              borderRight: `2px solid ${ORANGE}`,
            }
          ),
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(),
    }
  );
};
