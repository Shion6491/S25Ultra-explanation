import React from "react";
import { Github, Linkedin, Mail, Code, Palette, Smartphone, ExternalLink, Chrome, Youtube } from 'lucide-react';

const About = ({ hasAnimated }) => {
    const features = [
        {
            icon: <Code className="w-8 h-8 mb-4 text-black" />,
            title: "シンプルだけどおしゃれで印象的",
            description: "Galaxy S25 Ultraの丸みを帯びたデザインに、滑らかで頑丈なチタニウムフレームにSペンを内蔵し、モダンかつ大胆なデザイン。"
        },
        {
            icon: <Palette className="w-8 h-8 mb-4 text-black" />,
            title: "魅力的なカラーラインナップ",
            description: "チタニウムシルバーブルー,チタニウムブラック,チタニウムグレー,チタニウムホワイトシルバー,チタニウムジェットブラック,チタニウムジェットグリーン,チタニウムピンクゴールド"
        },
        {
            icon: <Smartphone className="w-8 h-8 mb-4 text-black" />,
            title: "囲って検索，音まで検索",
            description: "かこって検索は、画面上のあらゆるものを検索し、すばやく情報収集。画像や動画、テキストなどの対象物を、すぐに検索結果が得られます。さらに、いま聞いている音楽を検索することもできます"
        },
        {
            icon: <ExternalLink className="w-8 h-8 mb-4 text-black" />,
            title: "Galaxy AI",
            description: "さまざまなニーズを叶える一歩先を行く、AIがパートナーになる、次世代のモバイルAIが到来。日常会話のように話しかけるだけで、日々のタスクを簡単に確認。"
        },
    ];

    return (
        <section id="about" className="py-16 px-6 bg-gray-50">
            <div className="max-w-full mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated?.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    
                    {/* メインタイトル */}
                    <h2 className="text-4xl font-bold mb-16 text-center text-gray-900">
                        Introduction
                    </h2>

                    {/* メインコンテンツエリア */}
                    <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
                        
                        {/* 左側：ProVisual Engine説明 */}
                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-gray-900">
                                次世代フラッグシップスマートフォン
                            </h3>
                            
                            <div className="space-y-4 text-gray-700">
                                <p>「新しいスマホに買い替えるなら、これ一択」</p>
                                <p>と言えるほどの高性能を持ち、初めて手にした瞬間からその魅力に驚かされることでしょう。</p>
                                
                                <div className="mt-6">
                                    <h4 className="font-semibold mb-3 text-gray-900">なぜGalaxy S25 Ultraなのか</h4>
                                    <ul className="space-y-2 text-sm">
                                        <li>• 2025年の最新フラッグシップモデル</li>
                                        <li>• 日常だけでなくクリエイティブやプロ用途にも対応</li>
                                        <li>• 高性能で長く快適に使える</li>
                                        <li>• 新しいAI機能の中で最も注目すべきはパーソナライズ機能</li>
                                        <li>• カメラ性能に何よりもこだわりたいならS25Ultra</li>
                                    </ul>
                                </div>
                                
                               
                            </div>

                            {/* ソーシャルリンク */}
                            <div className="flex space-x-6 justify-start mt-8">
                                <a href="https://www.samsung.com/jp/smartphones/galaxy-s25-ultra/?srsltid=AfmBOoog9ZvKp_bn7OcPvm9NvSgqTB9s8-212ZORL5qyv2LST9-RR5Lc" target="_blank" rel="noopener noreferrer" 
                                   className="p-2 rounded-full hover:bg-gray-100 transition-all">
                                    <Chrome className="w-6 h-6 text-gray-600 hover:text-blue-600" />
                                </a>
                                <a href="https://www.youtube.com/watch?v=_epJDUwbDh4" target="_blank" rel="noopener noreferrer"
                                   className="p-2 rounded-full hover:bg-gray-100 transition-all">
                                    <Youtube className="w-6 h-6 text-gray-600 hover:text-blue-600" />
                                </a>
                                <a href="mailto:razer.kazuki0530@gmail.com"
                                   className="p-2 rounded-full hover:bg-gray-100 transition-all">
                                    <Mail className="w-6 h-6 text-gray-600 hover:text-blue-600" />
                                </a>
                            </div>
                        </div>

                        {/* 右側：画像 */}
                        <div className="flex items-center justify-center">
                            <img 
                                src="/images/camera.jpg" 
                                alt="Galaxy S25 Ultra"
                                className="w-full h-96 object-cover rounded-lg shadow-lg"
                            />
                        </div>
                    </div>

                    {/* 機能カードセクション */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
                                <div className="flex justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="font-semibold mb-4 text-lg text-gray-900">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;