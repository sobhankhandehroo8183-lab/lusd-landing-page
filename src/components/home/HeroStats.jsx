// src/components/home/HeroStats.jsx
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { BsPeople, BsCoin, BsTrophy } from 'react-icons/bs';
import { useEffect, useState } from 'react';

const HeroStats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [inView, hasAnimated]);

  const stats = [
    {
      icon: <BsCoin className="text-3xl text-yellow-400" />,
      value: 8450,
      label: 'Total Coins',
      suffix: '+'
    },
    {
      icon: <BsPeople className="text-3xl text-purple-400" />,
      value: 1234,
      label: 'Participants',
      suffix: ''
    },
    {
      icon: <BsTrophy className="text-3xl text-pink-400" />,
      value: 50000,
      label: 'Prize Pool',
      prefix: '$'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700 hover:border-purple-500 transition-all"
        >
          <div className="flex justify-center mb-3">
            {stat.icon}
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {hasAnimated ? (
              <CountUp
                start={0}
                end={stat.value}
                duration={2.5}
                separator=","
                suffix={stat.suffix}
                prefix={stat.prefix}
              />
            ) : (
              '0'
            )}
          </div>
          <div className="text-gray-400">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HeroStats;