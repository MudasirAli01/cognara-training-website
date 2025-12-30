import { useParams } from 'react-router-dom';

const ServicesPage = () => {
  const { serviceType } = useParams();

  const services = {
    training: {
      title: 'Corporate Training',
      description: 'Comprehensive training programs designed to enhance skills and knowledge in various domains.',
      features: [
        'Customized training modules',
        'Certified instructors',
        'Hands-on workshops',
        'Industry-relevant curriculum'
      ]
    },
    consulting: {
      title: 'Consulting Services',
      description: 'Expert consulting services to help your business grow and overcome challenges.',
      features: [
        'Business strategy development',
        'Process optimization',
        'Technology consulting',
        'Market analysis'
      ]
    },
    development: {
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs.',
      features: [
        'Web application development',
        'Mobile app development',
        'Cloud solutions',
        'UI/UX design'
      ]
    }
  };

  const service = services[serviceType] || {
    title: 'Our Services',
    description: 'Explore our range of professional services designed to help your business succeed.',
    features: []
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4">
      <div className="max-w-4xl mx-auto py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{service.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{service.description}</p>
        
        {service.features.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">What We Offer</h2>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg className="h-6 w-6 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Ready to get started?</h3>
              <p className="text-gray-600 mb-4">Contact us today to learn more about how we can help your business grow.</p>
              <a 
                href="/contact" 
                className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;
