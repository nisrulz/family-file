/**
 * Loadable example files for the example library.
 * All people, numbers and addresses are fictional placeholders.
 */

import { SAMPLE_FORM, SAMPLE_LISTS, SAMPLE_CUSTOM } from './sample.js';

export const FILE_EXAMPLES = [
  {
    id: 'blank',
    title: 'Blank file',
    description: 'Start fresh. Your theme and layout choices stay.',
    reset: true,
    data: null
  },
  {
    id: 'delhi-london',
    title: 'Parents in Delhi, son in London',
    description: 'Two parents, a son abroad, medicines, bank details, property and wishes.',
    mode: 'other',
    primary: true,
    data: {
      form: SAMPLE_FORM,
      lists: SAMPLE_LISTS,
      custom: SAMPLE_CUSTOM
    }
  },
  {
    id: 'home-care',
    title: 'Elder care at home',
    description: 'A parent living alone with a home nurse, daily routine and medical wishes.',
    mode: 'other',
    data: {
      form: {
        first_relation: 'Mother',
        father_name: 'Lakshmi Nair',
        father_dob: '1948-05-14',
        father_blood: 'A+',
        father_aadhaar: '1234 5678 9012',
        father_pan: 'ABCDE1234F',
        father_phone: '+91 00000 00021',
        father_email: 'lakshmi.nair@example.com',
        father_native: 'Kochi, Kerala',
        living: 'Alone at home',
        languages: 'Malayalam, English',
        english: 'Yes',
        med_decider: 'Meera Nair, daughter, +91 00000 00022',
        prepared_by: 'Meera Nair, daughter, Bengaluru',
        father_conditions: 'Type 2 diabetes, osteoarthritis',
        father_allergies: 'Penicillin',
        aids: 'Walker, BP monitor',
        hospital: 'City Hospital, Kochi',
        hospital_phone: '+91 11 0000 0000',
        pharmacy: 'City Pharmacy, Kochi',
        pharmacy_phone: '+91 11 0000 0001',
        insurer: 'Star Health',
        health_policy: 'SH-000000',
        tpa_name: 'Medi Assist',
        tpa: '1800 425 2255',
        advance: 'No ventilator beyond 14 days. Meera knows this wish.',
        medical_notes: 'Low salt diet. Physiotherapy twice a week.',
        n_erss: '112',
        n_ambulance: '108',
        n_doctor: 'Dr. S. Rao, +91 00000 00005',
        n_hospital: 'City Hospital, +91 11 0000 0000',
        nearby: 'Meera Nair, +91 00000 00022',
        daily_check: 'Nurse Latha, 8 am',
        address: 'Flat 3, Example Apartments, Kochi',
        floor: '2nd floor, lift works',
        bill_bank: 'SBI, Main Branch, a/c 1234',
        nomination: 'Yes, on all',
        sleep: 'Wake 6 am, sleep 9:30 pm',
        meals: 'Breakfast 8, lunch 1, dinner 8',
        diet: 'Low salt, vegetarian',
        mobility: 'Walks with a walker, needs help on stairs',
        nurse: 'Latha, +91 00000 00025, Mon to Sat 8 am to 2 pm',
        physio: 'Knee exercises at home, Monday and Thursday',
        rites: 'Cremation',
        organ: 'Yes',
        messages: 'Keep the family close.',
        file_at: 'Blue folder, bedroom almirah',
        docs_at: 'SBI locker 221, Kochi',
        file_copy: 'Meera Nair, +91 00000 00022',
        know1: 'Meera Nair, +91 00000 00022'
      },
      lists: {
        meds: [
          { who: 'Person 1', name: 'Metformin 500', dose: '500 mg', when: 'Morning', for: 'Diabetes' }
        ],
        doctors: [
          {
            name: 'Dr. S. Rao',
            speciality: 'Family physician',
            place: 'City Hospital',
            phone: '+91 00000 00005'
          }
        ],
        contacts: [
          {
            name: 'Meera Nair',
            relation: 'Daughter',
            phone: '+91 00000 00022',
            city: 'Bengaluru',
            notes: 'Primary contact'
          }
        ],
        help: [
          {
            name: 'Latha',
            role: 'Home nurse',
            phone: '+91 00000 00025',
            timing: 'Mon to Sat, 8 am to 2 pm',
            notes: 'Gives morning medicines'
          }
        ]
      },
      custom: {
        medical: [{ label: 'Physiotherapy', value: 'Knee exercises, Monday and Thursday' }]
      }
    }
  },
  {
    id: 'single-parent',
    title: 'Single parent with a guardian plan',
    description: 'A parent and child, with a guardian named for school and digital accounts.',
    mode: 'self',
    data: {
      form: {
        first_relation: 'Self',
        father_name: 'Rohit Deshmukh',
        father_dob: '1982-09-03',
        father_blood: 'B+',
        father_phone: '+91 00000 00031',
        father_email: 'rohit.deshmukh@example.com',
        father_native: 'Pune, Maharashtra',
        living: 'Together at home',
        languages: 'Marathi, Hindi, English',
        english: 'Yes',
        med_decider: 'Neha Deshmukh, sister, +91 00000 00032',
        prepared_by: 'Rohit Deshmukh',
        father_conditions: 'None',
        hospital: 'City Hospital, Pune',
        pharmacy: 'City Pharmacy, Pune',
        n_doctor: 'Dr. A. Mehta, +91 00000 00005',
        will: 'Yes, signed',
        executor: 'Neha Deshmukh, +91 00000 00032',
        heirs: 'Aarav Deshmukh, son',
        advance: 'Sister Neha is guardian for Aarav.',
        passwords_at: 'Password manager, recovery with Neha.',
        digital_help: 'Neha Deshmukh, +91 00000 00032',
        docs_at: 'Home file, study cupboard',
        file_at: 'Home file, study cupboard',
        file_copy: 'Neha Deshmukh, +91 00000 00032',
        know1: 'Neha Deshmukh, +91 00000 00032'
      },
      lists: {
        people: [
          {
            name: 'Aarav Deshmukh',
            relation: 'Son',
            dob: '2014-06-20',
            phone: '',
            notes: 'School: Example Public School'
          }
        ],
        contacts: [
          {
            name: 'Neha Deshmukh',
            relation: 'Sister',
            phone: '+91 00000 00032',
            city: 'Pune',
            notes: 'Guardian named in the will'
          }
        ],
        digital: [
          {
            service: 'Email',
            login: 'rohit.deshmukh@example.com',
            access: 'Neha',
            notes: 'Recovery contact set'
          }
        ]
      },
      custom: {}
    }
  },
  {
    id: 'couple-abroad',
    title: 'Couple in Hyderabad, daughter in Dubai',
    description: 'Two parents in India and their main contact abroad.',
    mode: 'other',
    data: {
      form: {
        first_relation: 'Father',
        father_name: 'Imran Sheikh',
        father_dob: '1955-01-12',
        father_blood: 'O+',
        father_phone: '+91 00000 00041',
        father_email: 'imran.sheikh@example.com',
        father_native: 'Hyderabad, Telangana',
        second_relation: 'Mother',
        mother_name: 'Farah Sheikh',
        mother_dob: '1958-08-22',
        mother_blood: 'A+',
        mother_phone: '+91 00000 00042',
        mother_native: 'Hyderabad, Telangana',
        living: 'Together at home',
        languages: 'Urdu, Hindi, English',
        english: 'Yes',
        med_decider: 'Sana Sheikh, daughter, +971 50 000 0001',
        prepared_by: 'Sana Sheikh, daughter, Dubai',
        father_conditions: 'High blood pressure',
        mother_conditions: 'Thyroid',
        father_allergies: 'None',
        mother_allergies: 'None',
        hospital: 'City Hospital, Hyderabad',
        pharmacy: 'City Pharmacy, Hyderabad',
        n_doctor: 'Dr. S. Rao, +91 00000 00005',
        nomination: 'Yes, on all',
        bill_bank: 'SBI, Main Branch, a/c 1234',
        advance: 'Both want no prolonged ventilation. Sana knows.',
        rites: 'Burial',
        organ: 'Yes',
        child_name: 'Sana Sheikh',
        child_relation: 'Daughter',
        child_city: 'Dubai, UAE',
        child_phone: '+971 50 000 0001',
        child_email: 'sana.sheikh@example.com',
        child_tz: 'GST, UTC+4',
        child_besttime: '6 pm to 10 pm IST',
        file_at: 'Blue folder, study',
        docs_at: 'SBI locker 221, Hyderabad',
        file_copy: 'Sana Sheikh, +971 50 000 0001',
        know1: 'Sana Sheikh, +971 50 000 0001'
      },
      lists: {
        banks: [
          {
            bank: 'State Bank of India',
            branch: 'Main Branch',
            type: 'Savings, joint',
            last4: '1234',
            ifsc: 'SBIN0000000',
            joint: 'Farah Sheikh',
            nominee: 'Sana Sheikh'
          }
        ],
        meds: [
          {
            who: 'Person 1',
            name: 'Amlodipine 5',
            dose: '5 mg',
            when: 'Morning',
            for: 'Blood pressure'
          }
        ],
        contacts: [
          {
            name: 'Sana Sheikh',
            relation: 'Daughter',
            phone: '+971 50 000 0001',
            city: 'Dubai',
            notes: 'Calls every evening'
          }
        ]
      },
      custom: {}
    }
  }
];
