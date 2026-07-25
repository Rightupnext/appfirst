import React from "react";
import { useTranslation } from "react-i18next";

const FEATURES = [
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784639497/istockphoto-1203970413-612x612-removebg-preview_yeawce.png",
    title: "premiumFeatures.items.0.title",
    description: "premiumFeatures.items.0.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784639568/istockphoto-2221080319-612x612-removebg-preview_mefuwg.png",
    title: "premiumFeatures.items.1.title",
    description: "premiumFeatures.items.1.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784639692/istockphoto-2152423617-612x612-removebg-preview_eetchq.png",
    title: "premiumFeatures.items.2.title",
    description: "premiumFeatures.items.2.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784548072/Four_PNG_Transparent_Four_Creative_Company_Vector_Png_Entrepreneurship_Entrepreneurial_Team_PNG_Image_For_Free_Download_oth2lf.jpg",
    title: "premiumFeatures.items.3.title",
    description: "premiumFeatures.items.3.description",
  },
];

const PremiumFeatures = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-b from-[#F7FBFF] via-white to-[#F7FBFF]">

      <style>{`
        @keyframes fadeUp{
          from{
            opacity:0;
            transform:translateY(60px);
          }
          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        @keyframes floating{
          0%,100%{
            transform:translateY(0px);
          }
          50%{
            transform:translateY(-10px);
          }
        }

        @keyframes pulseBorder{
          0%,100%{
            box-shadow:0 0 0 rgba(14,83,122,.15);
          }
          50%{
            box-shadow:0 15px 35px rgba(14,83,122,.15);
          }
        }

        .top-line{
          height:6px;
          background:linear-gradient(90deg,#18C7C2,#0E537A,#18C7C2);
          border-radius:999px;
          animation:floating 5s ease-in-out infinite;
        }

        .feature-card{
          animation:fadeUp .8s ease both;
          transition:all .35s ease;
        }

        .feature-card:hover{
          transform:translateY(-12px);
        }

        .card-inner{
          animation:pulseBorder 4s ease infinite;
        }

        .image-box{
          animation:floating 5s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6">

        <div className="top-line w-full mb-14"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

          {FEATURES.map((item, index) => (

            <div
              key={index}
              className="feature-card"
              style={{
                animationDelay: `${index * .15}s`,
              }}
            >

              <div className="card-inner bg-white rounded-3xl border border-cyan-500 shadow-xl px-8 py-10 h-full text-center">

                <div className="image-box h-28 rounded-2xl bg-gradient-to-br from-cyan-50 to-white flex items-center justify-center">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      className="max-h-24 object-contain"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-cyan-400 flex items-center justify-center text-cyan-500 font-bold">
                      IMG
                    </div>
                  )}

                </div>

                <h3 className="mt-8 text-xl font-bold text-slate-900 leading-snug">
                  {t(item.title)}
                </h3>

                <p className="mt-5 text-slate-600 leading-8">
                  {t(item.description)}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default PremiumFeatures;