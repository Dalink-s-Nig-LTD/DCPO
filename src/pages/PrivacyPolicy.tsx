import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import dalinksLogo from "@/assets/dalinks-logo.png";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-8 md:py-20 bg-gradient-to-b from-secondary to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center mb-8 md:mb-12">
                <img src={dalinksLogo} alt="DALINK'S NIGERIA LTD Logo" className="h-16 md:h-24 w-16 md:w-24 mb-4 md:mb-6" />
                <h1 className="text-3xl md:text-5xl font-bold text-primary mb-3 md:mb-4">Privacy Policy</h1>
                <p className="text-muted-foreground text-base md:text-lg">Last updated: September 30, 2025</p>
                <div className="w-16 md:w-20 h-1 bg-accent mt-4 md:mt-6"></div>
              </div>
              
              <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
                <div className="flex items-center mb-4 md:mb-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center mr-3 md:mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-primary">Privacy Policy for DALINK&#39;S NIGERIA LTD</h2>
              </div>

                <p className="text-gray-700 mb-4 md:mb-6">
                  This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
                </p>
                
                <p className="text-gray-700 mb-6">
                  We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
                </p>
              </div>
              
              {/* Interpretation and Definitions Card */}
              <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-primary">Interpretation and Definitions</h2>
                </div>
                
                <div className="ml-14">
                  <h3 className="text-xl font-semibold text-primary mb-3">Interpretation</h3>
                  <p className="text-gray-700 mb-4">
                    The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-primary mb-3">Definitions</h3>
                  <p className="text-gray-700 mb-4">For the purposes of this Privacy Policy:</p>

                  <ul className="space-y-4 text-gray-700 mb-6">
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to DALINK'S NIGERIA LTD, Redeemers University Ede.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Country</strong> refers to: Nigeria</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Service</strong> refers to the Website.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>Website</strong> refers to DALINK'S NIGERIA LTD, accessible from dalinks.ng</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-accent font-semibold mr-2">•</span>
                      <span><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Data Collection Card */}
              <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-primary">Collecting and Using Your Personal Data</h2>
                </div>
                
                <div className="ml-14">
                  <h3 className="text-xl font-semibold text-primary mb-3">Types of Data Collected</h3>
                  
                  <h4 className="text-lg font-medium text-accent mb-2">Personal Data</h4>
                  <p className="text-gray-700 mb-4">While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>

                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-6">
                    <li>Email address</li>
                    <li>First name and last name</li>
                    <li>Phone number</li>
                    <li>Address, State, Province, ZIP/Postal code, City</li>
                    <li>Usage Data</li>
                  </ul>
                  
                  <h4 className="text-lg font-medium text-accent mb-2">Usage Data</h4>
                  <p className="text-gray-700 mb-4">Usage Data is collected automatically when using the Service.</p>
                  
                  <p className="text-gray-700 mb-4">Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
                  
                  <p className="text-gray-700 mb-4">When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device's unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>
                  
                  <p className="text-gray-700 mb-6">We may also collect information that Your browser sends whenever You visit Our Service or when You access the Service by or through a mobile device.</p>
                  
                  <h3 className="text-xl font-semibold text-primary mb-3">Tracking Technologies and Cookies</h3>
                  <p className="text-gray-700 mb-4">We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies We use include beacons, tags, and scripts to collect and track information and to improve and analyze Our Service. The technologies We use may include:</p>

                  <ul className="space-y-4 text-gray-700 mb-6">
                    <li className="flex items-start">
                      <div className="min-w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3 mt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold text-primary">Cookies or Browser Cookies.</span> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="min-w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3 mt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold text-primary">Web Beacons.</span> Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages or opened an email and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).
                      </div>
                    </li>
                  </ul>
                  
                  <p className="text-gray-700 mb-4">Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser.</p>

                  <p className="text-gray-700 mb-6">We use both Session and Persistent Cookies for the purposes set out below:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Necessary Cookies Card */}
                    <div className="bg-gray-50 rounded-lg p-5 border-l-4 border-primary shadow-sm">
                      <h5 className="font-bold text-primary mb-2">Necessary / Essential Cookies</h5>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="font-medium">Type:</span> Session Cookies</p>
                        <p><span className="font-medium">Administered by:</span> Us</p>
                        <p><span className="font-medium">Purpose:</span> These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts.</p>
                      </div>
                    </div>
                    
                    {/* Acceptance Cookies Card */}
                    <div className="bg-gray-50 rounded-lg p-5 border-l-4 border-accent shadow-sm">
                      <h5 className="font-bold text-primary mb-2">Cookies Policy / Notice Acceptance</h5>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="font-medium">Type:</span> Persistent Cookies</p>
                        <p><span className="font-medium">Administered by:</span> Us</p>
                        <p><span className="font-medium">Purpose:</span> These Cookies identify if users have accepted the use of cookies on the Website.</p>
                      </div>
                    </div>
                    
                    {/* Functionality Cookies Card */}
                    <div className="bg-gray-50 rounded-lg p-5 border-l-4 border-primary shadow-sm md:col-span-2">
                      <h5 className="font-bold text-primary mb-2">Functionality Cookies</h5>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="font-medium">Type:</span> Persistent Cookies</p>
                        <p><span className="font-medium">Administered by:</span> Us</p>
                        <p><span className="font-medium">Purpose:</span> These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience.</p>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">For more information about the cookies we use and your choices regarding cookies, please visit our Cookies Policy or the Cookies section of our Privacy Policy.</p>

              </div>
            </div>
            
            {/* Use of Personal Data Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Use of Your Personal Data</h2>
              </div>
              
              <div className="ml-14">
                <p className="text-gray-700 mb-4">The Company may use Personal Data for the following purposes:</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Service Provision</p>
                    <p className="text-gray-700">To provide and maintain our Service, including to monitor the usage of our Service.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Account Management</p>
                    <p className="text-gray-700">To manage Your registration as a user of the Service and provide access to different functionalities.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Contract Performance</p>
                    <p className="text-gray-700">For the development, compliance and undertaking of purchase contracts or other contracts with Us.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Communication</p>
                    <p className="text-gray-700">To contact You regarding updates or informative communications related to functionalities, products or contracted services.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Marketing</p>
                    <p className="text-gray-700">To provide You with news, special offers, and general information about other goods, services and events which We offer.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Request Management</p>
                    <p className="text-gray-700">To attend and manage Your requests to Us.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Business Transfers</p>
                    <p className="text-gray-700">For evaluating or conducting a merger, divestiture, restructuring, or other sale or transfer of Our assets.</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-accent">
                    <p className="font-medium text-primary">Data Analysis</p>
                    <p className="text-gray-700">For data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns.</p>
                  </div>
                </div>

                </div>
              </div>
            </div>

            {/* Sharing Personal Information Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.283.356-1.857m0 0a3.002 3.002 0 015.288 0M12 14a4 4 0 100-8 4 4 0 000 8z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Sharing Your Personal Information</h2>
              </div>

              <div className="ml-14">
                <p className="text-gray-700 mb-4">We may share Your personal information in the following situations:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.</li>
                  <li><strong>For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
                  <li><strong>With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.</li>
                  <li><strong>With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.</li>
                  <li><strong>With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.</li>
                  <li><strong>With Your consent:</strong> We may disclose Your personal information for any other purpose with Your consent.</li>
                </ul>
              </div>
            </div>
            {/* Data Retention and Transfer Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h4M8 7a2 2 0 012-2h4a2 2 0 012 2v8a2 2 0 01-2 2h-4a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Data Retention and Transfer</h2>
              </div>

              <div className="ml-14">
                <h3 className="text-xl font-semibold text-accent mb-2">Retention of Your Personal Data</h3>
                <p className="text-gray-700 mb-4">The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.</p>
                <p className="text-gray-700 mb-6">The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer periods.</p>

                <h3 className="text-xl font-semibold text-accent mb-2">Transfer of Your Personal Data</h3>
                <p className="text-gray-700 mb-4">Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those from Your jurisdiction.</p>
                <p className="text-gray-700 mb-4">Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.</p>
                <p className="text-gray-700">The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.</p>
              </div>
            </div>

            {/* Delete Personal Data Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Delete Your Personal Data</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700 mb-4">You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
                <p className="text-gray-700 mb-4">Our Service may give You the ability to delete certain information about You from within the Service.</p>
                <p className="text-gray-700 mb-4">You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.</p>
                <p className="text-gray-700">Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.</p>
              </div>
            </div>

            {/* Disclosure of Personal Data Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Disclosure of Your Personal Data</h2>
              </div>
              <div className="ml-14">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-accent mb-2">Business Transactions</h3>
                  <p className="text-gray-700">If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>
                </div>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-accent mb-2">Law enforcement</h3>
                  <p className="text-gray-700">Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-accent mb-2">Other legal requirements</h3>
                  <p className="text-gray-700">The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 mt-2">
                    <li>Comply with a legal obligation</li>
                    <li>Protect and defend the rights or property of the Company</li>
                    <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
                    <li>Protect the personal safety of Users of the Service or the public</li>
                    <li>Protect against legal liability</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Security of Personal Data Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Security of Your Personal Data</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700">The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>
              </div>
            </div>

            {/* Children's Privacy Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Children's Privacy</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700">Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.</p>
                <p className="text-gray-700 mt-4">If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.</p>
              </div>
            </div>

            {/* Links to Other Websites Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Links to Other Websites</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700">Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
                <p className="text-gray-700 mt-4">We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</p>
              </div>
            </div>

            {/* Changes to this Privacy Policy Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5V4H4zm0 12h5v-5H4v5zm8-12v5h5V4h-5zm8 5h-5V4h5v5zM4 12h5v5H4v-5zm8 5v-5h5v5h-5z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Changes to this Privacy Policy</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700">We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
                <p className="text-gray-700 mt-4">We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.</p>
                <p className="text-gray-700 mt-4">You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
              </div>
            </div>

            {/* Contact Us Card */}
            <div className="bg-white rounded-xl shadow-xl p-8 mb-10">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary">Contact Us</h2>
              </div>
              <div className="ml-14">
                <p className="text-gray-700">If you have any questions about this Privacy Policy, You can contact us:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mt-2">
                  <li>By email: <a href="mailto:info@dalinks.ng" className="text-accent hover:underline">info@dalinks.ng</a></li>
                  <li>By visiting this page on our website: <a href="https://dalinks.ng/contact" className="text-accent hover:underline">https://dalinks.ng/contact</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;