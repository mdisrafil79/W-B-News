import Link from "next/link";
interface Navs{
    slug: string,
    tittle: string,
    topicId:string | null,
    url: string,
    scrapable: boolean
}

const NavLinks = async() => {
    const res = await fetch("https://news-api-v2.vercel.app/api/categories")
    const data = await res.json();
    const navs : Navs[] = data.data;
    const filteredNavs = navs.filter(n => n.scrapable)
    return (
        <div className="flex gap-5 justify-center mt-5">
            <Link href={"/"}>Home</Link>
            {filteredNavs.map((n,index) => <Link key={index} href={n.slug}>{n.tittle}</Link>)}

        </div>
    );
};

export default NavLinks;