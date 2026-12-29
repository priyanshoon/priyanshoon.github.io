import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";
import { loadImageDataUri } from "../loadOgImage";

const CREAM = "#fbf1c7";
const ORANGE = "#fe8019";
const RED = "#fb4934";
const YELLOW = "#fabd2f";
const MUTED = "#d5c4a1";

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

export default async post => {
  const title = post.data.title ?? "";
  const titleSize = title.length > 32 ? 52 : title.length > 22 ? 62 : 74;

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
                  "radial-gradient(circle at 82% 40%, rgba(254, 128, 25, 0.3) 0%, rgba(251, 73, 52, 0.08) 28%, rgba(29, 32, 33, 0) 56%), radial-gradient(circle at 70% 85%, rgba(211, 134, 155, 0.16) 0%, rgba(29, 32, 33, 0) 55%), linear-gradient(135deg, #1d2021 0%, #282828 55%, #32302f 100%)",
              },
            },
          },
          ...gridLines,
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "58px",
                right: "-128px",
                width: "520px",
                height: "520px",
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
                top: "-52px",
                right: "-218px",
                width: "700px",
                height: "700px",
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
                top: "-14px",
                right: "2px",
                width: "507px",
                height: "800px",
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "72px",
                left: "64px",
                width: "620px",
                height: "486px",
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
                      height: "280px",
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
                      width: "592px",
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
                                },
                                children: [
                                  {
                                    type: "div",
                                    props: {
                                      style: {
                                        width: "12px",
                                        height: "12px",
                                        background: RED,
                                        marginRight: "12px",
                                      },
                                    },
                                  },
                                  {
                                    type: "span",
                                    props: {
                                      style: {
                                        fontSize: "20px",
                                        fontWeight: 700,
                                        letterSpacing: "4px",
                                        color: YELLOW,
                                      },
                                      children: "PRIYANSHOON / BLOG",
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
                                  marginTop: "38px",
                                  maxHeight: "300px",
                                  overflow: "hidden",
                                  fontSize: `${titleSize}px`,
                                  fontWeight: 700,
                                  lineHeight: 1.18,
                                  letterSpacing: "-1px",
                                  color: CREAM,
                                },
                                children: title,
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
                                  display: "flex",
                                  alignItems: "center",
                                  fontSize: "21px",
                                  color: MUTED,
                                },
                                children: [
                                  "by ",
                                  {
                                    type: "span",
                                    props: {
                                      style: {
                                        marginLeft: "8px",
                                        fontWeight: 700,
                                        color: CREAM,
                                      },
                                      children: post.data.author,
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "20px",
                                  fontWeight: 700,
                                  color: YELLOW,
                                },
                                children: new URL(SITE.website).hostname,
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
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "20px",
                left: "20px",
                width: "24px",
                height: "24px",
                borderTop: `2px solid ${ORANGE}`,
                borderLeft: `2px solid ${ORANGE}`,
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "24px",
                height: "24px",
                borderTop: `2px solid ${ORANGE}`,
                borderRight: `2px solid ${ORANGE}`,
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                bottom: "20px",
                left: "20px",
                width: "24px",
                height: "24px",
                borderBottom: `2px solid ${ORANGE}`,
                borderLeft: `2px solid ${ORANGE}`,
              },
            },
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                bottom: "20px",
                right: "20px",
                width: "24px",
                height: "24px",
                borderBottom: `2px solid ${ORANGE}`,
                borderRight: `2px solid ${ORANGE}`,
              },
            },
          },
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
