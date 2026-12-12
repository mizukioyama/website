function setupCategoryFilter() {
    //let currentLang = localStorage.getItem("lang") || "ja";
    //const getLang = () => currentLang;

    const artworks = [
        {
            title: { ja: "裏裏", en: "uraura" },
            caption: { ja: "展示作品：アナログ", en: "Exhibited work: Analog" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2026", "Paint"],
            textContent: { ja: "アクリル, キャンバス", en: "acrylic, canvas" },
            img: "img/uraura-web.webp",
            ImageData: "img/uraura-opt.webp"
        },
        {
            title: { ja: "表表", en: "hyouhyou" },
            caption: { ja: "展示作品：アナログ", en: "Exhibited work: Analog" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2026", "Paint"],
            textContent: { ja: "アクリル, キャンバス", en: "acrylic, canvas" },
            img: "img/hyouhyou-web.webp",
            ImageData: "img/hyouhyou-web.webp"
        },
        {
            title: { ja: "蒼縁", en: "sōen" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/souen-web.jpg",
            ImageData: "img/souen.jpg"
        },
        {
            title: { ja: "海淵", en: "Kaien" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/kaien-web.jpg",
            ImageData: "img/kaien.jpg"
        },
        {
            title: { ja: "#2504", en: "#2504" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202504-web.jpg",
            ImageData: "img/202504.jpg"
        },
        {
            title: { ja: "#2503", en: "#2503" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202503-web.jpg",
            ImageData: "img/202503.jpg"
        },
        {
            title: { ja: "#2501", en: "#2501" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202501-web.jpg",
            ImageData: "img/202501.jpg"
        },
        {
            title: { ja: "時間と変化", en: "Time and change" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2025", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/time-and-change-web.jpg",
            ImageData: "img/time-and-change.jpg"
        },
        {
            //title
            title: { ja: "蒼想", en: "Sōsō / Soso" },
            //展示、未展示
            caption: { ja: "未発表", en: "Unpublished" },
            //制作について、キャプション
            text: { ja: "青が喚起する未来や希望のイメージに、あえて冷たさや距離感を織り交ぜることで、感情の安易な誘導を避けている。<br>本作は、観る人の意識が作品に触れた瞬間、見えない波動が静かに作用し、思考や視点に時間を超えて働きかける「感覚の設計図」のようなゆるやかな変化をもたらす存在となる。思いや意図は、言葉にすることで確かに伝わる。一方で、波動やエネルギーは可視化できず、感じ取れる人にしか届かない。それでも、言葉がなくとも“何か”が伝わる感覚は、確かに存在する。果たして、永く残るのは明確な言語なのか、それとも目に見えない感覚なのか。その問いを視覚的に構成し、見る人の内側に静かに働きかける。", en: "By deliberately interweaving coldness and distance into the image of the future and hope evoked by blue, we avoid the easy manipulation of emotions. This work becomes a presence that, at the moment an observer's consciousness touches it, quietly influences with an invisible wave, bringing about a gentle change akin to a 'blueprint of sensation' that works on thoughts and perspectives beyond time.Thoughts and intentions certainly convey meaning when expressed in words. On the other hand, waves and energies cannot be visualized and only reach those who can perceive them.Even so, the sense that 'something' is conveyed without words indeed exists.What truly lasts longer: clear language or invisible sensations? This question is visually constructed and quietly influences the inner self of the observer." },
            //制作 年、ジャンル
            category: ["2024", "Paint"],
            //作法
            textContent: { ja: "油絵具, 水彩, アクリル, キャンバス, オーダー", en: "Oil paint, watercolor, acrylic, canvas, order" },
            //gallery img
            img: "img/sousou-web.jpg",
            //modal img
            ImageData: "img/sousou.jpg"
        },//Unreleased
        {
            title: { ja: "#2403", en: "#2403" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2024", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202403-web.jpg",
            ImageData: "img/202403.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2402", en: "#2402" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2024", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202402-web.jpg",
            ImageData: "img/202402.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2401", en: "#2401" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2024", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202401-web.jpg",
            ImageData: "img/202401.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "幽昧", en: "#2344" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "白と黒の境目が溶け合い、形のない影が煙のように漂う。まがまがしさと抽象の間を行き来する思考の断片を、目だけでは捉えきれない感覚として描いた。目に見えるものと見えないもののうち、何が心に残るのだろう。", en: "The boundary between black and white dissolves, and shapeless shadows drift like smoke. I rendered fragments of thought that move between the uncanny and the abstract as a sensation the eye alone cannot grasp. Of what is seen and what is unseen, what stays with us?" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202344-1-web.jpg",
            ImageData: "img/202344-1.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2342", en: "#2342" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202342-web.jpg",
            ImageData: "img/202342.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2341", en: "#2341" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202341-web.jpg",
            ImageData: "img/202341.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2340", en: "#2340" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202340-web.jpg",
            ImageData: "img/202340.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"

        },
        {
            title: { ja: "#2339", en: "#2339" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202339-web.jpg",
            ImageData: "img/202339.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,08", en: "#23,000,08" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,08-web.jpg",
            ImageData: "img/23,000,08.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,07", en: "#23,000,07" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,07-web.jpg",
            ImageData: "img/23,000,07.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,06", en: "#23,000,06" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,06-web.jpg",
            ImageData: "img/23,000,06.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2338", en: "#2338" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202338-web.jpg",
            ImageData: "img/202338.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "心樹", en: "Shinju" },
            caption: { ja: "展示作品：デジタル", en: "Exhibited works" },
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            text: { ja: "幾重にも重ねた変化の葉が、やがてひとつの球体を結び、 それは心の奥底──静かにたゆたう源を象っています。 大地に根を張るように、静かに光る 目には見えない「エネルギー（心）の源」を表現しました。", en: "The layers of changing leaves, stacked upon each other, eventually form a single sphere, which symbolizes the depths of the heart – a quietly swaying source. Just as roots are anchored in the earth, it expresses the unseen 'source of energy (heart)' that shines quietly." },
            category: ["2023", "Digital"],
            img: "img/shinju-web.jpg",
            ImageData: "img/shinju.jpg"
        },
        {
            title: { ja: "#2337", en: "#2337" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202337-web.jpg",
            ImageData: "img/202337.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,05", en: "#23,000,05" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,05-web.jpg",
            ImageData: "img/23,000,05.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,04", en: "#23,000,04" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,04-web.jpg",
            ImageData: "img/23,000,04.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,03", en: "#23,000,03" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,03-web.jpg",
            ImageData: "img/23,000,03.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2336", en: "#2336" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202336-web.jpg",
            ImageData: "img/202336.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2334", en: "#2334" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202334-web.jpg",
            ImageData: "img/202334.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2326", en: "#2326" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202326-web.jpg",
            ImageData: "img/202326.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,02", en: "#23,000,02" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,02-web.jpg",
            ImageData: "img/23,000,02.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#23,000,01", en: "#23,000,01" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Photo"],
            textContent: { ja: "Photo, 加工", en: "Photo, processing" },
            img: "img/23,000,01-web.jpg",
            ImageData: "img/23,000,01.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },
        {
            title: { ja: "#2319", en: "#2319" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2023", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202319-web.jpg",
            ImageData: "img/202319.jpg",
            link: "https://opensea.io/0x99c7a15cd91d9acb4d9fb047e453639f0efa2335/galleries"
        },//2022
        {
            title: { ja: "映し神", en: "Utsushigami" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2022", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/utushigami-web.jpg",
            ImageData: "img/utushigami.jpg"
        },
        {
            title: { ja: "#2203", en: "#2203" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2022", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/202203-web.jpg",
            ImageData: "img/202203.jpg"
        },
        {
            title: { ja: "#2202", en: "#2202" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2022", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/202202-web.jpg",
            ImageData: "img/202202.jpg"
        },
        {
            title: { ja: "#2201", en: "#2201" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2022", "Digital"],
            textContent: { ja: "生成AI, 加工", en: "Generative AI, processing" },
            img: "img/202201-web.jpg",
            ImageData: "img/202201.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "挑戦", en: "Chōsen / Chousen" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2022", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/tyousen-web.jpg",
            ImageData: "img/tyousen.jpg"
        },//========2021
        {
            title: { ja: "#2110", en: "#2110" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "映像, 加工", en: "Generative AI, processing" },
            img: "img/202110-web.jpg",
            ImageData: "img/202110.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "広縁", en: "Kōen" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "映像, 加工", en: "Generative AI, processing" },
            img: "img/kouen-web.jpg",
            ImageData: "img/kouen.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "心境", en: "Shinkyō" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "映像, 加工", en: "Generative AI, processing" },
            img: "img/shinkyou-web.jpg",
            ImageData: "img/shinkyou.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2109", en: "#2109" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202109-web.jpg",
            ImageData: "img/202109.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2108", en: "#2108" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "写真と作品を組み合わせ、加工。リアルを切り取り作品へ。", en: "Combining and editing photos and works. Capturing reality and turning it into art." },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202108-web.jpg",
            ImageData: "img/202108.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2107", en: "#2107" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202107-web.jpg",
            ImageData: "img/202107.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2106", en: "#2106" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202106-web.jpg",
            ImageData: "img/202106.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2105", en: "#2105" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202105-web.jpg",
            ImageData: "img/202105.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2104", en: "#2104" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202104-web.jpg",
            ImageData: "img/202104.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2103", en: "#2103" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202103-web.jpg",
            ImageData: "img/202103.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2102", en: "#2102" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202102-web.jpg",
            ImageData: "img/202102.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "#2101", en: "#2101" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Digital"],
            textContent: { ja: "Photo, 生成AI, 加工", en: "Photo, Generative AI, processing" },
            img: "img/202101-web.jpg",
            ImageData: "img/202101.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },
        {
            title: { ja: "戦争", en: "Sensō" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/sensou-web.jpg",
            ImageData: "img/sensou.jpg"
        },
        {
            title: { ja: "幸緑", en: "Konryoku" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/kouryoku-web.jpg",
            ImageData: "img/kouryoku.jpg",
        },
        {
            title: { ja: "金雲", en: "Kin’un" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "幸福を呼ぶように輝き、たなびく雲をイメージした。金色の中に、静けさと力強さが同居する。ひとつの色が、どんな感覚や記憶を呼び起こすのだろう。", en: "I pictured gleaming, drifting clouds that seem to bring happiness. Stillness and strength coexist in the gold. What feelings and memories might a single color evoke?" },
            category: ["2021", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/kinun-web.jpg",
            ImageData: "img/kinun.jpg",
        },
        {
            title: { ja: "輝き", en: "Kagayaki" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            text: { ja: "光と闇が混ざり合う狭間。その中から生まれる「輝き」は、ただ明るいだけの光ではなく、闇を知ることで初めて放たれる深みを持った光。この作品は、人生や内面に潜む暗がりを抱えながらも、そこから立ち上がる力や、心の奥で静かに灯る希望を象徴しています。見る人の中にある「影」にそっと寄り添いながらも、無意識の領域へ静かに光を届け、感情の奥深くを揺らすことを意図しています。「輝き」は固定された意味を持たず、観るたびに異なる解釈や波動をもたらします。それはまるで、あなたの心が必要とするメッセージを、そっと差し出すかのように。<br>本作は、TAJO（トスカーナ芸術鑑定機構）より公式認定を受けています。", en: "A gap where light and darkness mix.The 'glow' that emerges from there is not just bright light, but a deep light that can only be emitted by knowing the darkness.This work symbolizes the strength to rise from the darkness that lurks in one's life and within oneself, and the hope that quietly lights up deep in the heart.The work is intended to gently embrace the 'shadow' within the viewer, while quietly delivering light to the unconscious and stirring the depths of one's emotions.'Glow' has no fixed meaning, and brings about different interpretations and vibrations each time you view it.It is as if it is gently offering you a message that your heart needs." },
            category: ["2021", "Paint", "Certified"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/kagayaki-web.jpg",
            ImageData: "img/kagayaki.jpg",
        },
        {
            title: { ja: "#2100", en: "#2100" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2021", "Paint"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/202100-web.jpg",
            ImageData: "img/202100.jpg",
            link: "https://opensea.io/ja/collection/massless-energy-art"
        },//========2010~17
        {
            title: { ja: "#1702", en: "#1702" },
            caption: { ja: "未発表", en: "Unpublished" },
            text: { ja: "専門学校デザイン科に入学後、課題制作として取り組んだ作品。一枚の紙を破り、構成し直すことで「見え方が変わる」という視覚的変化に着目。破る、貼るというシンプルな行為を通して、素材の新たな表情や関係性を探った。紙という日常的な素材に手を加えることで、固定されたイメージからの解放を試みた作品。", en: "This is a piece that I worked on as an assignment after entering a vocational school's design department. I focused on the visual change of 'how it looks' by tearing a piece of paper and recomposing it. Through the simple act of tearing and pasting, I explored new expressions and relationships of the material. By tinkering with the everyday material of paper, this piece attempted to free itself from fixed images." },
            category: ["2010-2017", "Collage"],
            textContent: { ja: "Paint", en: "Paint" },
            img: "img/201702-web.jpg",
            ImageData: "img/201702.jpg",
        },
        {
            title: { ja: "#1701", en: "#1701" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "コラージュ, 画用紙", en: "Collage, Drawing paper" },
            text: { ja: "専門学校デザイン科に入学後、課題制作として取り組んだ作品。一枚の紙を破り、構成し直すことで「見え方が変わる」という視覚的変化に着目。破る、貼るというシンプルな行為を通して、素材の新たな表情や関係性を探った。紙という日常的な素材に手を加えることで、固定されたイメージからの解放を試みた作品。", en: "This is a piece that I worked on as an assignment after entering a vocational school's design department. I focused on the visual change of 'how it looks' by tearing a piece of paper and recomposing it. Through the simple act of tearing and pasting, I explored new expressions and relationships of the material. By tinkering with the everyday material of paper, this piece attempted to free itself from fixed images." },
            category: ["2010-2017", "Collage"],
            img: "img/201701-web.jpg",
            ImageData: "img/201701.jpg",
        },
        {
            title: { ja: "海底", en: "Kaitei" },
            caption: { ja: "未発表 Certified", en: "Unpublished" },
            textContent: { ja: "Paint, 抽象画, 画用紙", en: "Paint, abstract painting, Drawing paper" },
            text: { ja: "高校3年次の制作。最初は「冬」をテーマに描き始めたが、完成した作品から深海を連想し、「海底」に改題した。深海に差し込むような白い光と、感情が色として混ざり合うような表現で、内面の静けさや揺らぎを描いた。見る人によって異なる景色が現れる、抽象的な表現を目指した。<br>本作は、日本・モンゴル外交関係樹立50周年記念事業認定より公式認定を受けています。", en: "I made this work in my final year of high school. I began with winter as the subject, then renamed it after the finished painting reminded me of the deep sea. White light that seems to reach into the depths and colors that mingle like feelings express an inner stillness and unrest. I wanted to make an abstract work in which different viewers might see different landscapes.<br>This work was officially certified as part of the project commemorating the 50th anniversary of diplomatic relations between Japan and Mongolia." },
            category: ["2010-2017", "Paint"],
            img: "img/kaitei-web.jpg",
            ImageData: "img/kaitei.jpg"
        },
        {
            title: { ja: "無題", en: "Mudai" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 抽象画, 画用紙", en: "Paint, abstract painting, Drawing paper" },
            text: { ja: "高校3年次制作。<br>溜め込んだ感情は、時間とともに濃度を増す。創作を離れた1年間の静けさは、やがて嵐のように筆先へと現れた。日々の放課後、美術室の片隅で生まれた「無題」のこの作品は、自分の奥に沈んでいたものたちを、初めて他者に見せるための入り口だった。<br>2016年｜第67回宮城県高等学校美術展（優秀賞）賞", en: "Created in the third year of high school. <br>Packed-up emotions become more intense with time. The calm of a year away from creating eventually emerged like a storm on the tip of the brush. This 'Untitled' work, born in a corner of the art room every day after school, was the gateway for the artist to show others for the first time the things that had been buried deep inside him. <br>2016 | Awarded the Excellence Award at the 67th Miyagi Prefectural High School Art Exhibition" },
            category: ["2010-2017", "Paint"],
            img: "img/2016無題-web.jpg",
            ImageData: "img/2016無題.jpg"
        },//#2015
        {
            title: { ja: "#1504", en: "#1504" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "Paint, 抽象画, 画用紙", en: "Paint, abstract painting, Drawing paper" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2010-2017", "Paint"],
            img: "img/201504-web.jpg",
            ImageData: "img/201504-web.jpg"
        },
        {
            title: { ja: "#1503", en: "#1503" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "Paint, 抽象画, 画用紙", en: "Paint, abstract painting, Drawing paper" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2010-2017", "Paint"],
            img: "img/201503-web.jpg",
            ImageData: "img/201503-web.jpg"
        },
        {
            title: { ja: "#1502", en: "#1502" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "Paint, イラスト, 画用紙", en: "Paint, Illustration, Drawing paper" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2010-2017", "Paint"],
            img: "img/201502-web.jpg",
            ImageData: "img/201502-web.jpg"
        },
        {
            title: { ja: "#1501", en: "#1501" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "Paint, イラスト, 画用紙", en: "Paint, Illustration, Drawing paper" },
            text: { ja: "準備中...", en: "Preparing…" },
            category: ["2010-2017", "Paint"],
            img: "img/201501-web.jpg",
            ImageData: "img/201501-web.jpg"
        },//#2014
        {
            title: { ja: "#1402", en: "#1402" },
            caption: { ja: "未発表", en: "Unpublished" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "高校1年次2作目の作品。<br>頭の中にあるイメージや感覚を、そのまま画面に落とし込むことを意識して制作した。具象的なモチーフを持たず、線や色彩、構成の流れを通じて思考の断片を可視化している。完成された形を目指すのではなく、描く行為そのものを探求する過程でもあった。", en: "This is my second work from my first year of high school. I created this piece with the intention of putting the images and feelings in my head directly onto the canvas. There is no concrete motif, and I visualize fragments of my thoughts through lines, colors, and the flow of the composition. It was also a process of exploring the act of drawing itself, rather than aiming for a completed form." },
            category: ["2010-2017", "Paint"],
            img: "img/201402-web.jpg",
            ImageData: "img/201402.jpg"
        },
        {
            title: { ja: "#1401", en: "#1401" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201401-web.jpg",
            ImageData: "img/201401.jpg"
        },//#2013
        {
            title: { ja: "#1307", en: "#1307" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201307-web.jpg",
            ImageData: "img/201307.jpg"
        },
        {
            title: { ja: "#1306", en: "#1306" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201306-web.jpg",
            ImageData: "img/201306.jpg"
        },
        {
            title: { ja: "#1305", en: "#1305" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201305-web.jpg",
            ImageData: "img/201305.jpg"
        },
        {
            title: { ja: "#1304", en: "#1304" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201304-web.jpg",
            ImageData: "img/201304.jpg"
        },
        {
            title: { ja: "#1303", en: "#1303" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201303-web.jpg",
            ImageData: "img/201303.jpg"
        },
        {
            title: { ja: "#1302", en: "#1302" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201302-web.jpg",
            ImageData: "img/201302.jpg"
        },
        {
            title: { ja: "#1301", en: "#1301" },
            caption: { ja: "展示作品", en: "Exhibited works" },
            textContent: { ja: "Paint, 画用紙", en: "Paint, Drawing paper" },
            text: { ja: "スケッチブックとは異なるスケールの中で、構図のバランスや余白の扱いを模索しながら、空間に対する意識を広げていった。初期衝動や試行錯誤の痕跡がそのまま画面に残っている。", en: "In a scale different from that of a sketchbook, I expanded my awareness of space while exploring the balance of the composition and how to use the white space. Traces of my initial impulses and trial and error remain on the surface." },
            category: ["2010-2017", "Paint"],
            img: "img/201301-web.jpg",
            ImageData: "img/201301.jpg"
        }
    ];

    const itemsPerPage = 8;
    let selectedGenre = "all";
    let selectedYear = "all";
    let currentPage = 1;
    let filtered = [];
    let activeModalItem = null;
    let modalOpener;
    const modalBackground = new Map();

    function getLang() {
        return document.documentElement.lang === "ja" ? "ja" : "en";
    }

    function isYearFilter(value) {
        return /^\d{4}(?:-\d{4})?$/.test(value);
    }

    function filterArtworks() {
        return artworks.filter(item => {
            const matchesGenre = selectedGenre === "all" || item.category.includes(selectedGenre);
            const matchesYear = selectedYear === "all" || item.category.includes(selectedYear);
            return matchesGenre && matchesYear;
        });
    }

    function getFilterLabel(value) {
        const option = [...document.querySelectorAll("#category-menu li[data-category]")]
            .find(item => item.dataset.category === value);
        return option ? option.textContent.trim() : value;
    }

    function getSelectedFilterLabel() {
        const labels = [];
        if (selectedGenre !== "all") labels.push(getFilterLabel(selectedGenre));
        if (selectedYear !== "all") labels.push(getFilterLabel(selectedYear));
        return labels.join(" × ") || getFilterLabel("all") || "All";
    }

    function syncCategorySelection() {
        document.querySelectorAll("#category-menu li[data-category]").forEach(item => {
            const value = item.dataset.category;
            const active = value === "all"
                ? selectedGenre === "all" && selectedYear === "all"
                : isYearFilter(value)
                    ? value === selectedYear
                    : value === selectedGenre;
            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });
    }

    function updateResultCount(total) {
        const gallery = document.getElementById("gallery-container");
        const galleryBox = gallery?.parentElement;
        const sidebar = document.getElementById("sidebar-container");
        if (!gallery || !galleryBox || !sidebar) return;

        let resultCount = document.getElementById("gallery-result-count");
        if (!resultCount) {
            resultCount = document.createElement("p");
            resultCount.id = "gallery-result-count";
            resultCount.className = "gallery-result-count";
            resultCount.setAttribute("role", "status");
            resultCount.setAttribute("aria-live", "polite");
            sidebar.appendChild(resultCount);
        }

        let emptyState = document.getElementById("gallery-empty-state");
        if (!emptyState) {
            emptyState = document.createElement("p");
            emptyState.id = "gallery-empty-state";
            emptyState.className = "gallery-empty-state";
            emptyState.setAttribute("role", "status");
            emptyState.setAttribute("aria-live", "polite");
            galleryBox.insertBefore(emptyState, gallery);
        }

        const language = getLang();
        resultCount.dataset.resultCount = String(total);
        resultCount.dataset.selectedGenre = selectedGenre;
        resultCount.dataset.selectedYear = selectedYear;
        resultCount.textContent = language === "ja"
            ? "該当作品 " + total + "件"
            : total + " works";

        let selection = document.getElementById("gallery-filter-selection");
        if (!selection) {
            selection = document.createElement("p");
            selection.id = "gallery-filter-selection";
            galleryBox.insertBefore(selection, emptyState);
        }
        selection.textContent = (language === "ja" ? "選択中 | " : "Filters | ") + getSelectedFilterLabel();

        emptyState.textContent = language === "ja"
            ? "該当作品なし。"
            : "No matching works.";
        emptyState.hidden = total !== 0;
        gallery.hidden = total === 0;
    }
    // Works whose description is still a placeholder render no description
    // field in the modal at all (catalog-style display). Data is left as-is,
    // so a real description added later is shown without further changes.
    // The JA placeholder text is matched after stripping trailing dots:
    // scripts/embed-gallery-captions.cjs fails the build when a generated
    // file still contains that placeholder literally, so it is never
    // written out in this source file.
    const DESCRIPTION_PLACEHOLDERS = new Set([
        "作品説明は準備中です。",
        "Preparing…", "Artwork description forthcoming."
    ]);
    function isPlaceholderDescription(text) {
        if (!text) return true;
        return [text.ja, text.en].some(value =>
            typeof value !== "string" || value.trim() === "" || DESCRIPTION_PLACEHOLDERS.has(value.trim()) || value.trim().replace(/[.．…]+$/u, "") === "準備中");
    }


    function truncateText(text, maxLength = 500) {
        return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
    }

    function renderGallery() {
        const lang = getLang();
        const container = document.getElementById("gallery-container");
        if (!container.dataset.thumbFallbackBound) {
            container.dataset.thumbFallbackBound = "1";
            container.addEventListener("error", (event) => {
                const target = event.target;
                if (target && target.tagName === "IMG" && target.dataset.original && !target.dataset.fallback) {
                    target.dataset.fallback = "1";
                    target.src = target.dataset.original;
                }
            }, true);
        }
        if (!container) return;

        container.classList.remove("show");

        filtered = filterArtworks();
        syncCategorySelection();
        updateResultCount(filtered.length);
        const start = (currentPage - 1) * itemsPerPage;
        const pageItems = filtered.slice(start, start + itemsPerPage);

        container.innerHTML = "";
        pageItems.forEach(item => {
            const year = item.category.find(value => /^\d{4}$/.test(value));
            const category = item.category.filter(value => !isYearFilter(value)).join(" · ");

            const div = document.createElement("div");
            div.className = "work";
            div.innerHTML = `
            <div class="work-img">
                <img src="${item.img}" alt="${item.title[lang]}" loading="lazy" decoding="async">
                <a href="#" class="button view-policy-button" data-index="${filtered.indexOf(item)}">
                    <p class="gallery-work-heading"><span>${item.title[lang]}</span>${year ? ` <time datetime="${year}">${year}</time>` : ""}</p>
                    <p class="gallery-work-category">${category}</p>
                </a>
            </div>
        `;
            container.appendChild(div);
            const thumbImg = div.querySelector(".work-img img");
            if (thumbImg) {
                thumbImg.dataset.original = item.img;
                thumbImg.src = item.img.replace(/^img\//, "img/thumb/").replace(/\.[a-z0-9]+$/i, ".webp");
            }
        });

        renderPagination(filtered.length);
        setTimeout(() => container.classList.add("show"), 3);
        smoothScrollToTop(400);

        document.querySelectorAll(".view-policy-button").forEach(button => {
            button.addEventListener("click", (e) => {
                e.preventDefault();
                const index = parseInt(button.getAttribute("data-index"));
                showModal(filtered[index]);
            });
        });
    }

function showModal(item) {
    if (!item) return;
    const alreadyOpen = Boolean(activeModalItem);
    if (!alreadyOpen) modalOpener = document.activeElement;
    activeModalItem = item;

    const lang = getLang();
    const year = item.category.find(value => /^\d{4}$/.test(value));
    const categories = item.category.filter(value => !isYearFilter(value));
    const hasLink = !!item.link;
    const buttonLabel = hasLink && item.link.includes("buy") ? "Buy" : "View";
    const descriptionHtml = isPlaceholderDescription(item.text)
        ? ""
        : `<p class="gallery-modal-description">${truncateText(item.text[lang])}</p>`;

    const modalBox = document.getElementById("modalBox");
    if (!modalBox) return;

    // Previous / next work within the current filtered list.
    const currentIndex = filtered.indexOf(item);
    const prevItem = currentIndex > 0 ? filtered[currentIndex - 1] : null;
    const nextItem = currentIndex >= 0 && currentIndex < filtered.length - 1 ? filtered[currentIndex + 1] : null;
    const prevLabel = lang === "ja" ? "前の作品" : "Previous";
    const nextLabel = lang === "ja" ? "次の作品" : "Next";

    // Purchase availability (Mizuki 2026-12-12): analog works
    // from 2026 and "Chosen" are available as originals; digital
    // works as NFT or washi print (NFT in preparation); others
    // vary and need consultation.
    const isDigital = categories.includes("Digital");
    const isOriginalAvailable = (Number(year) >= 2026 && categories.includes("Paint")) || item.title.ja === "挑戦";
    const availabilityMessage = isOriginalAvailable
        ? (lang === "ja" ? "購入可能（原画）" : "Available (original)")
        : isDigital
            ? (lang === "ja" ? "購入可能（NFT・和紙プリント／NFT準備中）" : "Available (NFT or washi print; NFT in preparation)")
            : (lang === "ja" ? "物によって購入できますが要相談" : "Availability varies; please inquire");

    // 言語別メッセージ
    const inquiryMessage = lang === "ja"
        ? `作品「${item.title.ja}」についてのお問い合せ、購入は当WebサイトのContactページのフォームよりご連絡ください。`
        : `For inquiries about or to purchase the work "${item.title.en}", please contact us using the form on the Contact page of this website.`;

    modalBox.innerHTML = `
        <div class="work-img">
            <div class="gallery-modal-header"><div class="works">
                <h2 id="gallery-modal-title">${item.title[lang]}</h2>
                <p>${[year, ...categories].filter(Boolean).join(" · ")}</p>
            </div>
            <button type="button" id="modalCloseBtn">${lang === "ja" ? "閉じる" : "Close"}</button></div>
            <div class="gallery-modal-body" tabindex="0">
            <img src="${item.ImageData || item.img}" alt="${item.title[lang]}">
            <div class="gallery-modal-metadata">
                <p>${truncateText(item.caption[lang])}</p>
                <p>${truncateText(item.textContent[lang])}</p>
                <p class="gallery-modal-availability">${availabilityMessage}</p>
            </div>
            <div class="gallery-modal-ornament" aria-hidden="true"></div>
            <div class="modal-text">
                ${descriptionHtml}
                ${hasLink ? `
                <a href="${item.link}" class="noise" rel="noopener" target="_blank">${buttonLabel} More</a>
                ` : ""}
                <p class="gallery-modal-inquiry">${inquiryMessage}</p>
                <a href="contact.html" class="noise gallery-modal-contact">Contact</a>

            </div>
            </div>
            <div class="gallery-modal-nav">
                ${prevItem ? `<button type="button" class="gallery-modal-prev">&#8592; ${prevLabel}</button>` : "<span></span>"}
                ${nextItem ? `<button type="button" class="gallery-modal-next">${nextLabel} &#8594;</button>` : "<span></span>"}
            </div>
        </div>
    `;

        modalBox.className = `modal-box animate-bottom`;
        const modalOverlay = document.getElementById("modalOverlay");
        modalOverlay?.style.setProperty("display", "block");
        modalBox.style.display = "block";
        modalBox.setAttribute("role", "dialog");
        modalBox.setAttribute("aria-modal", "true");
        modalBox.setAttribute("aria-labelledby", "gallery-modal-title");
        if (!alreadyOpen) {
            for (const child of document.body.children) {
                if (child === modalBox || child === modalOverlay || child.matches("script,style,link,#cursor,#stalker")) continue;
                modalBackground.set(child, child.inert); child.inert = true;
            }
        }
        document.getElementById("modalCloseBtn")?.focus({ preventScroll: true });
        modalBox.onkeydown = event => {
            if (event.key === "Escape") { event.preventDefault(); closeModal(); }
            if (event.key === "ArrowLeft" && prevItem) { event.preventDefault(); goToWork(prevItem); }
            if (event.key === "ArrowRight" && nextItem) { event.preventDefault(); goToWork(nextItem); }
            if (event.key === "Tab") {
                const controls = [...modalBox.querySelectorAll("a[href],button,[tabindex='0']")].filter(e => e.getClientRects().length);
                const first = controls[0], last = controls.at(-1);
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        };

        document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal, { once: true });
        const goToWork = (target) => {
            if (!target) return;
            showModal(target);
            const body = modalBox.querySelector(".gallery-modal-body");
            if (body) body.scrollTop = 0;
        };
        modalBox.querySelector(".gallery-modal-prev")?.addEventListener("click", () => goToWork(prevItem));
        modalBox.querySelector(".gallery-modal-next")?.addEventListener("click", () => goToWork(nextItem));
        if (modalOverlay) modalOverlay.onclick = closeModal;

        function closeModal() {
            modalBox.style.display = "none";
            modalOverlay?.style.setProperty("display", "none");
            modalBox.className = "modal-box";
            activeModalItem = null;
            for (const [child, inert] of modalBackground) child.inert = inert;
            modalBackground.clear();
            modalOpener?.focus({ preventScroll: true });
        }
    }

    function refreshOpenModal() {
        const modalBox = document.getElementById("modalBox");
        if (activeModalItem && modalBox?.style.display === "block") {
            showModal(activeModalItem);
        }
    }



    function renderPagination(totalItems) {
        const pagination = document.getElementById("pagination");
        if (!pagination) return;

        const totalPages = Math.ceil(totalItems / itemsPerPage);
        pagination.innerHTML = "";
        pagination.hidden = totalPages === 0;
        if (totalPages === 0) return;

        const maxVisible = 5;

        // 「前へ」ボタン
        if (currentPage > 1) {
            const prevBtn = document.createElement("button");
            prevBtn.type = "button";
            prevBtn.textContent = "Back";
            prevBtn.className = "prev-btn";
            prevBtn.setAttribute("aria-label", "Previous page");
            prevBtn.addEventListener("click", () => {
                currentPage--;
                renderGallery();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            pagination.appendChild(prevBtn);
        }

        // 最初のページ
        addPageButton(1);

        let startPage = Math.max(2, currentPage - 1);
        let endPage = Math.min(totalPages - 1, currentPage + 1);

        // 範囲調整（最大表示数を超えないように）
        while (endPage - startPage + 1 > maxVisible - 2) {
            if (startPage > 2) {
                startPage--;
            } else if (endPage < totalPages - 1) {
                endPage++;
            } else {
                break;
            }
        }

        // 省略記号（先頭と中間の間）
        if (startPage > 2) {
            const dots = document.createElement("span");
            dots.textContent = "...";
            dots.className = "dots";
            dots.setAttribute("aria-hidden", "true");
            pagination.appendChild(dots);
        }

        // 中間ページ
        for (let i = startPage; i <= endPage; i++) {
            addPageButton(i);
        }

        // 省略記号（中間と末尾の間）
        if (endPage < totalPages - 1) {
            const dots = document.createElement("span");
            dots.textContent = "...";
            dots.className = "dots";
            dots.setAttribute("aria-hidden", "true");
            pagination.appendChild(dots);
        }

        // 最後のページ（最終ページが2以上であれば）
        if (totalPages > 1) {
            addPageButton(totalPages);
        }

        // 「次へ」ボタン
        if (currentPage < totalPages) {
            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.textContent = "Next";
            nextBtn.className = "next-btn";
            nextBtn.setAttribute("aria-label", "Next page");
            nextBtn.addEventListener("click", () => {
                currentPage++;
                renderGallery();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            pagination.appendChild(nextBtn);
        }

        // 共通：ページ番号ボタン作成関数
        function addPageButton(pageNumber) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = pageNumber;
            btn.className = "page-btn" + (pageNumber === currentPage ? " active" : "");
            btn.setAttribute("aria-label", `Page ${pageNumber}`);
            if (pageNumber === currentPage) btn.setAttribute("aria-current", "page");
            btn.addEventListener("click", () => {
                currentPage = pageNumber;
                renderGallery();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            pagination.appendChild(btn);
        }
    }


    document.querySelectorAll("#category-menu li[data-category]").forEach(li => {
        li.setAttribute("role", "button");
        li.setAttribute("tabindex", "0");
        li.addEventListener("keydown", event => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            li.click();
        });
        li.addEventListener("click", () => {
            const value = li.dataset.category;
            if (value === "all") {
                selectedGenre = "all";
                selectedYear = "all";
            } else if (isYearFilter(value)) {
                selectedYear = selectedYear === value ? "all" : value;
            } else {
                selectedGenre = selectedGenre === value ? "all" : value;
            }

            currentPage = 1;
            renderGallery();
        });
    });

    function smoothScrollToTop(duration = 400) {
        const start = window.pageYOffset;
        const startTime = performance.now();
        function scrollStep(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            window.scrollTo(0, start * (1 - progress));
            if (progress < 1) requestAnimationFrame(scrollStep);
        }
        requestAnimationFrame(scrollStep);
    }

    // ✅ 言語ラジオボタンによる切り替え処理
    const langJaRadio = document.getElementById("langJa");
    const langEnRadio = document.getElementById("langEn");

    langJaRadio?.addEventListener("change", () => {
        if (langJaRadio.checked) {
            currentLang = "ja";
            localStorage.setItem("lang", currentLang);
            renderGallery();
            refreshOpenModal();
        }
    });

    langEnRadio?.addEventListener("change", () => {
        if (langEnRadio.checked) {
            currentLang = "en";
            localStorage.setItem("lang", currentLang);
            renderGallery();
            refreshOpenModal();
        }
    });

    // ✅ 初期言語状態の反映
    if (currentLang === "ja") {
        if (langJaRadio) langJaRadio.checked = true;
    } else {
        if (langEnRadio) langEnRadio.checked = true;
    }

    renderGallery(); // 初期描画

}

// サイドバーはmenu.jsで生成し、準備完了イベント後にギャラリー処理を開始する。
let gallerySidebarInitialized = false;

function initializeGallerySidebar() {
    if (gallerySidebarInitialized) return;

    const sidebarContainer = document.getElementById("sidebar-container");
    if (!sidebarContainer || !document.getElementById("category-menu")) return;

    gallerySidebarInitialized = true;
    setupCategoryFilter();
}

document.addEventListener("site:sidebar-ready", initializeGallerySidebar);
document.addEventListener("DOMContentLoaded", initializeGallerySidebar);
