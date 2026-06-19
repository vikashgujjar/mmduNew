import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-scriptschema',
  templateUrl: './scriptschema.component.html',
  styleUrls: ['./scriptschema.component.css']
})
export class ScriptschemaComponent implements OnInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      
      const data = {
        "@context": "https://schema.org",
        "@type": "CollegeOrUniversity",
        "name": "Maharishi Markandeshwar Deemed to be University",
        "url": "https://www.mmumullana.org/",
        "logo": "https://www.mmumullana.org/#",
        "sameAs": [
          "https://www.facebook.com/MMDUMullana/",
          "https://instagram.com/mmdumullana",
          "https://www.youtube.com/MaharishiMarkandeshwarUniversityMullana",
          "https://www.linkedin.com/school/maharishi-markandeshwar-university-mullana/"
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "1800 2740 240",
            "contactType": "toll free"
          }
        ]
      };

      s.innerHTML = JSON.stringify(data, undefined, 2);
      document.body.appendChild(s);
    }
  }
}
