'use client';
import Image from "next/image";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

// Function to remove <img> tags from the HTML content
const removeImageTags = (html: string) => {
    return html.replace(/<img[^>]*>/g, '');  // Remove all <img> tags
};

export default function Event({
    params,
}: {
    params: { id: string; group: string }; // Adjust to include 'group'
}) {
    const [blogData, setBlogData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Fetch the blog data using Axios
        const fetchBlog = async () => {
            try {
                // Construct the API URL dynamically
                const apiUrl = `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/ghost/${params.group}/${params.id}`;
                const response = await axios.get(apiUrl);
                setBlogData(response.data.data);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || "Failed to fetch blog data");
                setLoading(false);
            }
        };

        fetchBlog();
    }, [params.id, params.group]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    const imageUrl = blogData.feature_image.startsWith('http')
        ? blogData.feature_image
        : `${process.env.NEXT_PUBLIC_SERVER_API}${blogData.feature_image}`;

    // Remove any <img> tags from the HTML content before rendering

    const convertLinks = (text: string) => {
        return text.replace(
            /(?<!href=")(https?:\/\/[^\s<]+)/g,  // Ensures it doesn't modify existing <a> tags
            `<a href="$1" target="_blank" rel="noopener noreferrer" style="color: blue; text-decoration: underline;">$1</a>`
        );
    };
    
      
      const formattedText = convertLinks(blogData.html);
      
      
    const cleanHtmlContent = removeImageTags(formattedText);
    // const cleanHtmlContent = removeImageTags(convertLinks(blogData.html));

    return (
        <div className="px-[16px] py-[24px]">
            <div className="flex justify-between items-center mb-[40px]">
                <div>
                    <Link href="/" className="z-50 cursor-pointer absolute top-[20px] left-[20px] md:left-auto">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 20 20" aria-hidden="true" className="w-[24px] h-[24px] z-50 text-[#0C0C0C]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd"></path></svg>
                    </Link>
                </div>
                {/* <p className="font-[700] text-[16px] mb-[8px] tracking-[-0.32px] leading-none">{new Date(blogData.published_at).toLocaleDateString()}</p> */}
            </div>

            <h2 className="font-[700] text-[24px] mb-[8px] tracking-[-0.32px] leading-none">{blogData.title}</h2>

            {/* Display the featured image at the top */}
            <Image priority src={imageUrl} alt="" width={1000} height={1000} className="w-full h-[250px] object-cover rounded-[12px] my-[20px]" />

            {/* Render blog content without <img> tags */}
            <div style={{ whiteSpace: "pre-line" }} dangerouslySetInnerHTML={{ __html: cleanHtmlContent }} />
        </div>
    );
}
