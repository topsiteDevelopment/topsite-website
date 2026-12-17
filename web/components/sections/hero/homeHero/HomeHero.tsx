import Image from "next/image";
import { TextContent } from "@/components/sanity/text-content/TextContent";
import { Chip } from "@/components/ui/chip/Chip";

// 

interface homeHeroProps{
    services: string[];
}

export default function HomeHero({ services }: homeHeroProps) {
  return (
    <section className="relative -mt-20 flex min-h-[clamp(36rem,100svh,64rem)] items-center overflow-hidden bg-navy text-white">
      <div className="absolute inset-y-0 left-1/2 w-full max-w-625 -translate-x-1/2 min-[2500px]:mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <Image
          src="/HomepageHeroBackdrop.png"
          alt=""
          fill
          sizes="(min-width: 2500px) 2500px, 100vw"
          preload
          className="object-cover object-[100%_60%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/85 md:bg-transparent md:bg-linear-to-r md:from-navy/87 md:to-steel/10"
      />

      {/* pt clears the header; pb clears the wave, which grows with the screen. */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-32 sm:pb-44 lg:pb-64">
        <div className="max-w-2xl">
          <TextContent
            headingLevel={1}
            eyebrow="Visibility for Your Organization"
            eyebrowClassName="text-mist"
            headingClassName="text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl"
            heading="Get the Marketing Services You're After"
            afterHeading={
              <ul aria-label="Services" className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <li key={service}>
                    <Chip className="border-white text-white" variant="outline">
                      {service}
                    </Chip>
                  </li>
                ))}
              </ul>
            }
            body={
              <p className="text-balance">
                We help organizations increase their visibility and reach through tailored marketing
                strategies.
              </p>
            }
            links={[
              { label: "Contact For Pricing", href: "/learn-more", variant: "accent" },
              { label: "See Packages", href: "/packages", variant: "secondary" },
            ]}
          />
        </div>
      </div>

      <svg
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 1440 263"
        className="absolute bottom-0 left-0 block h-24 w-full sm:h-42 lg:h-48"
      >
        <path
          className="fill-steel"
          d="M-144 148.051V75.6074C418.188 398.503 866.616 -191.969 1527.24 68.3354C1539.38 73.1114 1551.6 78.1874 1563.9 83.5634L1584 92.8874V98.3594C1578.54 95.4794 1570.85 92.1434 1565.63 89.5514C1552.76 83.1794 1521.79 73.0274 1509.94 69.5714C1509.76 69.5114 1509.56 69.4634 1509.38 69.4034C1508.02 69.0194 1506.66 68.6474 1505.3 68.2634C1504.27 67.9754 1503.24 67.6874 1502.21 67.4114C1501.52 67.2194 1500.85 67.0274 1500.17 66.8474C1499.3 66.6074 1498.44 66.3674 1497.58 66.1394C1494.78 65.3834 1492 64.6394 1489.21 63.9074C1487.56 63.4754 1485.91 63.0434 1484.27 62.6234C1483.21 62.3474 1482.16 62.0834 1481.11 61.8194C1479.84 61.4954 1478.58 61.1714 1477.31 60.8474C1473.84 59.9834 1470.37 59.1314 1466.92 58.3034C1464.35 57.6914 1461.77 57.0794 1459.21 56.4794C1442.69 52.6394 1426.36 49.2674 1410.22 46.3274C1407.29 45.7874 1404.35 45.2714 1401.43 44.7674C1397.04 43.9994 1392.66 43.2794 1388.29 42.5714L1383.97 41.8994C1382.15 41.6115 1380.32 41.3354 1378.5 41.0714C1375.99 40.6874 1373.48 40.3154 1370.98 39.9674C1369.54 39.7634 1368.1 39.5594 1366.66 39.3674C1365.78 39.2354 1364.89 39.1154 1364 39.0074C1362.76 38.8274 1361.52 38.6714 1360.28 38.5034C1353.25 37.5914 1346.26 36.7514 1339.3 35.9954C1337.78 35.8154 1336.28 35.6594 1334.77 35.5034C1333.12 35.3354 1331.47 35.1674 1329.82 34.9994C1328.3 34.8434 1326.79 34.6994 1325.28 34.5554C1324.85 34.5194 1324.43 34.4714 1324 34.4354C1321.62 34.2194 1319.24 34.0034 1316.88 33.7994C1314.62 33.6074 1312.37 33.4154 1310.11 33.2474C1308.56 33.1154 1307.03 32.9954 1305.48 32.8754C1304.4 32.8034 1303.33 32.7314 1302.25 32.6474C1301.2 32.5754 1300.15 32.5034 1299.1 32.4314C1297.15 32.2994 1295.21 32.1794 1293.26 32.0594C1290.95 31.9034 1288.64 31.7834 1286.33 31.6514C1284.95 31.5794 1283.57 31.5074 1282.19 31.4354C1281.31 31.3994 1280.42 31.3514 1279.55 31.3034C1277.02 31.1834 1274.5 31.0754 1271.98 30.9674C1264.38 30.6794 1256.83 30.4634 1249.32 30.3434C1248.25 30.3194 1247.17 30.3074 1246.1 30.2834C1244.46 30.2714 1242.82 30.2474 1241.18 30.2354C1239.83 30.2234 1238.46 30.2234 1237.12 30.2114C1232.78 30.1994 1228.48 30.1994 1224.17 30.2354C714.216 34.8434 384.396 432.631 -144 148.051Z"
        />
        <path
          className="fill-navy"
          d="M1265.19 30.7376C1251.51 30.6047 1237.83 30.5618 1224.17 30.6087C1215.48 30.636 1206.84 30.7036 1198.25 30.8089C702.915 48.2066 375.389 427.78 -144 148.051V263H1584V98.3597C1545.13 77.8579 1501.85 66.4879 1459.21 56.4798C1440.07 52.031 1420.8 48.1152 1401.43 44.7679C1356.42 36.8977 1310.85 32.2396 1265.19 30.7376Z"
        />
      </svg>
    </section>
  );
}
