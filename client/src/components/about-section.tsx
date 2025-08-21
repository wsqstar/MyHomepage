import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern developer workspace" 
              className="rounded-2xl shadow-lg w-full" 
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Passionate Developer & Problem Solver
            </h3>
            
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                With over 5 years of experience in full-stack development, I specialize in creating 
                scalable web applications using modern technologies. My journey started with a 
                Computer Science degree, but my real learning happens through building real-world projects.
              </p>
              
              <p className="mb-4">
                I'm passionate about writing clean, maintainable code and staying up-to-date with 
                the latest industry trends. When I'm not coding, you can find me contributing to 
                open-source projects or mentoring junior developers.
              </p>
              
              <p>
                I believe in the power of technology to solve meaningful problems and create 
                positive impact in people's lives.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
