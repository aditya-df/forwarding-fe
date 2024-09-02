import Image from "next/image";

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-between p-6">
            <Image src={`${process.env.NEXT_PUBLIC_BASEURL}/container.jpg`}
                width={2000}
                height={2000}
                quality={100}
                alt="Picture of the author" className="h-96 w-full object-cover"
            />
        </main>
    );
}
